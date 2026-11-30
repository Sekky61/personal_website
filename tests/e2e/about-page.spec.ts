import { expect, test } from '@playwright/test'

test('renders MDX content on the about page', async ({ page }) => {
  await page.goto('/about')

  await expect(page).toHaveTitle(/About me \| Majer/)
  await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible()
  await expect(page.locator('h2 a[href="#education"]')).toBeVisible()
  await expect(
    page.getByText(/I am a programmer who enjoys web technologies/),
  ).toBeVisible()
  await expect(page.locator('strong')).toContainText([
    'Zig',
    'Rust',
    'TypeScript',
    'React',
  ])
  await expect(page.getByText('Show copied source')).toHaveCount(0)
})

test.describe('about page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('renders strong tags from prerendered MDX HTML', async ({ page }) => {
    await page.goto('/about')

    await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible()
    await expect(page.locator('strong', { hasText: 'Zig' })).toBeVisible()
    await expect(page.locator('strong', { hasText: 'TypeScript' })).toBeVisible()
  })

  test('a section permalink lands below the sticky header', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 420 })
    await page.goto('/about#education')

    const education = page.getByRole('heading', { name: 'Education' })
    await expect(education).toHaveAttribute('id', 'education')
    await expect(education).toBeInViewport()
    const headingTop = await education.evaluate((heading) => heading.getBoundingClientRect().top)
    const headerBottom = await page.getByRole('banner').evaluate((banner) => banner.getBoundingClientRect().bottom)
    expect(headingTop).toBeGreaterThanOrEqual(headerBottom)
  })
})
