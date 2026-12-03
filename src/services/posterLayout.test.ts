import { describe, expect, it } from 'vitest'
import { getPosterArtworkCandidate, getPosterRatingVisibility, isPosterArtworkReady } from './posterLayout'

describe('getPosterArtworkCandidate', () => {
  it('prefers clean artwork so app-composed logos stay on a separate layer', () => {
    expect(getPosterArtworkCandidate('poster', 'configured-poster.jpg', 'clean-poster.jpg', 'backdrop.jpg'))
      .toBe('clean-poster.jpg')
  })

  it('uses the configured poster if no clean alternate is available', () => {
    expect(getPosterArtworkCandidate('poster', 'configured-poster.jpg', undefined, 'backdrop.jpg'))
      .toBe('configured-poster.jpg')
  })

  it('falls back to clean poster and then backdrop when a catalog has no poster', () => {
    expect(getPosterArtworkCandidate('poster', undefined, 'clean-poster.jpg', 'backdrop.jpg'))
      .toBe('clean-poster.jpg')
    expect(getPosterArtworkCandidate('poster', undefined, undefined, 'backdrop.jpg'))
      .toBe('backdrop.jpg')
  })

  it('uses the backdrop when that artwork style is selected', () => {
    expect(getPosterArtworkCandidate('backdrop', 'poster.jpg', 'clean-poster.jpg', 'backdrop.jpg'))
      .toBe('backdrop.jpg')
  })
})

describe('getPosterRatingVisibility', () => {
  it('preserves an explicit off choice even with legacy style fields', () => {
    expect(getPosterRatingVisibility({ showRating: false, colorMode: 'dark', background: 'old-style' })).toBe(false)
  })

  it('preserves an explicit on choice', () => {
    expect(getPosterRatingVisibility({ showRating: true, colorMode: 'artwork' })).toBe(true)
  })

  it('defaults legacy settings with no rating preference to visible', () => {
    expect(getPosterRatingVisibility({ colorMode: 'artwork' })).toBe(true)
  })
})

describe('isPosterArtworkReady', () => {
  it('reveals artwork as soon as its own image is loaded, independently of optional title logos', () => {
    expect(isPosterArtworkReady('poster.jpg', 'poster.jpg')).toBe(true)
  })

  it('keeps a not-yet-loaded selected artwork covered', () => {
    expect(isPosterArtworkReady('backdrop.jpg', 'poster.jpg')).toBe(false)
  })

  it('does not block a fallback card with no artwork URL', () => {
    expect(isPosterArtworkReady(undefined, '')).toBe(true)
  })
})
