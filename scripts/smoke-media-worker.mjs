const workerUrl = process.env.AURALES_MEDIA_WORKER_URL?.trim()
const apiKey = process.env.AURALES_MEDIA_API_KEY
const appOrigin = process.env.AURALES_MEDIA_SMOKE_ORIGIN?.trim()
const mediaUrl = process.env.AURALES_MEDIA_SMOKE_URL?.trim()
const conversionUrl = process.env.AURALES_MEDIA_SMOKE_CONVERSION_URL?.trim()

if (!workerUrl || !apiKey || !appOrigin) {
  throw new Error('Set AURALES_MEDIA_WORKER_URL, AURALES_MEDIA_API_KEY, and AURALES_MEDIA_SMOKE_ORIGIN.')
}
if (apiKey.length < 32) throw new Error('AURALES_MEDIA_API_KEY must contain at least 32 characters.')

const base = new URL(workerUrl)
if (base.pathname !== '/' || base.search || base.hash || base.username || base.password ||
  (base.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(base.hostname))) {
  throw new Error('AURALES_MEDIA_WORKER_URL must be an HTTPS origin (localhost is allowed for development).')
}
const origin = new URL(appOrigin)
if (origin.origin !== appOrigin || (origin.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname))) {
  throw new Error('AURALES_MEDIA_SMOKE_ORIGIN must be an exact HTTPS origin (localhost is allowed for development).')
}

async function request(path, init = {}) {
  return fetch(new URL(path, base), { ...init, signal: AbortSignal.timeout(15_000) })
}

function assertSignedMediaUrl(value) {
  const signedUrl = new URL(value, `${base.origin}/`)
  if (signedUrl.origin !== base.origin || !/^\/v1\/media\/[a-f\d]{32}$/i.test(signedUrl.pathname) ||
    !signedUrl.searchParams.has('signature') || !signedUrl.searchParams.has('expires')) {
    throw new Error('Worker returned an invalid signed media URL.')
  }
  return signedUrl
}

async function assertBrowserRange(signedUrl, expectedContentType) {
  const ranged = await fetch(signedUrl, {
    headers: { Origin: origin.origin, Range: 'bytes=0-15' },
    signal: AbortSignal.timeout(15_000),
  })
  const bytes = await ranged.arrayBuffer()
  if (ranged.status !== 206 || bytes.byteLength !== 16 ||
    !ranged.headers.get('content-range')?.startsWith('bytes 0-15/') ||
    ranged.headers.get('access-control-allow-origin') !== origin.origin ||
    (expectedContentType && !ranged.headers.get('content-type')?.toLowerCase().startsWith(expectedContentType))) {
    throw new Error(`Signed media Range/CORS check failed (${ranged.status}).`)
  }
}

const healthResponse = await request('/health')
const health = await healthResponse.json()
if (!healthResponse.ok || health.status !== 'ok' || health.streamRanking !== true) {
  throw new Error(`Worker health check failed (${healthResponse.status}).`)
}

const unauthenticated = await request('/v1/capabilities')
if (unauthenticated.status !== 401) throw new Error('Worker capabilities endpoint did not reject a missing API key.')

const authorized = await request('/v1/capabilities', {
  headers: { Authorization: `Bearer ${apiKey}`, Origin: origin.origin },
})
const capabilities = await authorized.json()
if (!authorized.ok || capabilities.streamRanking !== true) {
  throw new Error(`Authenticated capabilities check failed (${authorized.status}).`)
}

const preflight = await request('/v1/capabilities', {
  method: 'OPTIONS',
  headers: {
    Origin: origin.origin,
    'Access-Control-Request-Method': 'GET',
    'Access-Control-Request-Headers': 'authorization',
  },
})
if (!preflight.ok || preflight.headers.get('access-control-allow-origin') !== origin.origin) {
  throw new Error('Worker CORS does not allow the configured Aurales app origin.')
}

console.log('Worker health, API-key enforcement, capabilities, and configured-origin CORS passed.')

if (capabilities.mediaDirectProxy) {
  const blockedSession = await request('/v1/media/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Origin: origin.origin,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url: 'https://not-allowlisted.invalid/video.mp4' }),
  })
  const blockedBody = await blockedSession.json()
  if (blockedSession.status !== 403 || blockedBody.error !== 'media_host_not_allowed') {
    throw new Error('Worker did not reject a media host outside the exact hostname allowlist.')
  }
  console.log('Unallowlisted media-host rejection passed.')
}

if (mediaUrl) {
  const source = new URL(mediaUrl)
  if (source.protocol !== 'https:') throw new Error('AURALES_MEDIA_SMOKE_URL must use HTTPS.')
  const sessionResponse = await request('/v1/media/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Origin: origin.origin,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url: source.toString() }),
  })
  const session = await sessionResponse.json()
  if (!sessionResponse.ok || typeof session.url !== 'string' || typeof session.expiresAt !== 'number') {
    throw new Error(`Signed media session check failed (${sessionResponse.status}). Verify the media host allowlist.`)
  }
  const signedUrl = assertSignedMediaUrl(session.url)
  await assertBrowserRange(signedUrl)

  signedUrl.searchParams.set('signature', '0'.repeat(64))
  const tampered = await fetch(signedUrl, { headers: { Range: 'bytes=0-15' }, signal: AbortSignal.timeout(15_000) })
  if (tampered.status !== 404) throw new Error('Worker did not reject a tampered media-session signature.')
  console.log('Allowlisted signed playback, byte ranges, media CORS, and signature rejection passed.')
}

if (conversionUrl) {
  const source = new URL(conversionUrl)
  if (source.protocol !== 'https:') throw new Error('AURALES_MEDIA_SMOKE_CONVERSION_URL must use HTTPS.')
  if (!capabilities.mediaMp4 || !capabilities.audioTranscode || !capabilities.videoTranscode) {
    throw new Error('The worker does not advertise the MP4/audio/video encoders required for the mobile conversion smoke test.')
  }

  const started = await request('/v1/media/conversions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Origin: origin.origin,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url: source.toString(),
      mode: 'h264AacLow',
      outputFormat: 'mp4',
      mobileCompatibility: true,
    }),
  })
  const job = await started.json()
  if (started.status !== 202 || typeof job.jobId !== 'string' || !/^[a-f\d]{32}$/i.test(job.jobId) || job.status !== 'processing') {
    throw new Error(`Mobile MP4 conversion did not start (${started.status}). Verify the source host allowlist and worker logs.`)
  }

  const deadline = Date.now() + 10 * 60 * 1000
  let result
  while (Date.now() < deadline) {
    const response = await request(`/v1/media/conversions/${job.jobId}`, {
      headers: { Authorization: `Bearer ${apiKey}`, Origin: origin.origin },
    })
    result = await response.json()
    if (!response.ok) throw new Error(`Mobile conversion status failed (${response.status}).`)
    if (result.jobId !== job.jobId || !['processing', 'ready', 'failed', 'cancelled'].includes(result.status)) {
      throw new Error('Worker returned an invalid mobile conversion status.')
    }
    if (result.status !== 'processing') break
    await new Promise((resolve) => setTimeout(resolve, 1_000))
  }
  if (!result || result.status !== 'ready') {
    const reason = result?.status ? ` (${result.status})` : ''
    throw new Error(`Mobile MP4 conversion did not complete${reason}.`)
  }
  const signedUrl = assertSignedMediaUrl(result.url)
  await assertBrowserRange(signedUrl, 'video/mp4')
  console.log(`Real mobile MP4 conversion and signed browser Range/CORS playback passed (${result.bytes} bytes).`)
}
