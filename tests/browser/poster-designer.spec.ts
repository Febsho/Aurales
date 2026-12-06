import { expect, test } from '@playwright/test'

test('Poster Designer applies artwork and retains an explicitly disabled rating', async ({ page }) => {
  await page.addInitScript(() => {
    const id = 'poster-designer-preview'
    localStorage.setItem('aurales_profiles_v1', JSON.stringify([{ id, name: 'Poster Designer', isDefault: true }]))
    localStorage.setItem('aurales_active_profile_v1', id)
    localStorage.setItem(`aurales_skip_profile_picker:profile:${id}`, 'true')
  })
  await page.route('https://api.themoviedb.org/**', (route) => route.fulfill({ json: {} }))
  await page.route('https://image.tmdb.org/**', (route) => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="150"><rect width="100" height="150" fill="navy"/></svg>',
  }))
  await page.goto('/settings?tab=artwork')
  const artwork = page.getByRole('group', { name: 'Poster artwork' })
  const rating = page.getByRole('switch', { name: 'Rating', exact: true })
  const initialImage = page.getByRole('img', { name: 'The Dark Knight poster', exact: true })
  await expect(initialImage).toBeVisible()
  const original = await initialImage.getAttribute('src')
  await artwork.getByRole('button', { name: 'Backdrop' }).click()
  const newImage = page.getByRole('img', { name: 'The Dark Knight backdrop', exact: true })
  await expect(newImage).toBeVisible()
  await expect(newImage).not.toHaveAttribute('src', original!)
  await expect.poll(() => newImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
  await rating.click()
  await expect(rating).toHaveAttribute('aria-checked', 'false')
  await page.reload()
  await expect(artwork.getByRole('button', { name: 'Backdrop' })).toHaveAttribute('aria-pressed', 'true')
  await expect(rating).toHaveAttribute('aria-checked', 'false')
})
