import { expect, test } from '@playwright/test'

test('portfolio projects have one clearly named repository link each', async ({ page }) => {
  await page.goto('/portfolio')

  const main = page.getByRole('main')
  const projects = main.getByRole('link', { name: /view repository.*opens in a new tab/i })
  await expect(projects).toHaveCount(6)
  const lifeOrganizer = main.getByRole('article', { name: 'Life organizer' })
  await expect(lifeOrganizer).toBeVisible()
  await expect(lifeOrganizer.getByRole('link')).toHaveCount(0)
  await expect(lifeOrganizer.locator('.repository-preview > img')).toHaveAttribute(
    'src',
    '/img/portfolio/life-organizer.webp',
  )
  const featured = projects.first()
  await expect(featured).toHaveAccessibleName(/RISC-V simulator/)
  await expect(featured).toHaveAttribute('href', 'https://github.com/Sekky61/riscv-sim')
  await expect(featured).toHaveAttribute('target', '_blank')
  await expect(featured.getByRole('heading', { level: 2 })).toHaveText('RISC-V simulator')
  await featured.focus()
  await expect(featured).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Tab')
  await expect(projects.nth(1)).toBeFocused()
})

test('portfolio cards fit a narrow viewport and keep their images and copy readable', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/portfolio')

  const projects = page.getByRole('main').locator('.repository-card')
  await expect(projects).toHaveCount(7)
  for (const project of await projects.all()) {
    await project.scrollIntoViewIfNeeded()
    const image = project.locator('.repository-preview > img')
    await expect.poll(() => image.evaluate((image) => image instanceof HTMLImageElement ? image.naturalWidth : 0)).toBeGreaterThan(0)
  }

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
})


test('project context stays outside the original project cards', async ({ page }) => {
  await page.goto('/portfolio')

  const main = page.getByRole('main')
  await expect(main.locator('.portfolio-project-context')).toHaveCount(4)
  await expect(main.locator('.repository-card .portfolio-project-context')).toHaveCount(0)
  const nixStory = main.locator('.portfolio-project').filter({ has: page.getByRole('heading', { name: 'Nix config', exact: true }) })
  await expect(nixStory.locator('.portfolio-project-context')).toBeVisible()
  await expect(nixStory.getByRole('link')).toHaveAttribute('href', 'https://github.com/Sekky61/nix-config')
  await expect(main.locator('.repository-card dl')).toHaveCount(0)
  await expect(main.locator('.portfolio-project-context').getByText('Private project')).toBeVisible()
  await expect(main.getByRole('region', { name: 'More projects' }).locator('.repository-card')).toHaveCount(3)
})
