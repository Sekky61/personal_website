import { expect, test } from '@playwright/test'

test('renders code samples inside an article page', async ({ page }) => {
  await page.goto('/post/test')

  await expect(page).toHaveTitle(/Testing article \| Majer/)
  await expect(
    page.getByRole('heading', { name: 'Testing article' }),
  ).toBeVisible()

  await expect(page.getByText(/int main\(int argc\) \{\}/)).toBeVisible()
  await expect(page.getByText('mkdir foo')).toBeVisible()
  await expect(page.getByText(/Alt, Tab, cyclenext/)).toBeVisible()
  await expect(page.getByText('Loading code sample...')).toHaveCount(0)
  await expect(page.getByText('Code sample failed to load.')).toHaveCount(0)
})

test('confirms when the code was copied and announces clipboard failures', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/post/test')

  const sample = page.locator('.code-sample').filter({ hasText: 'mkdir foo' })
  await sample.getByRole('button', { name: 'Copy code', exact: true }).press('Enter')
  await expect(sample.getByRole('status')).toHaveText('Code copied to clipboard.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('mkdir foo')

  await context.clearPermissions()
  await page.evaluate(() => {
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: () => Promise.reject(new DOMException('Access denied', 'NotAllowedError')),
    })
  })
  await sample.getByRole('button', { name: /Copy code again/ }).press('Enter')
  await expect(sample.getByRole('status')).toBeVisible()
  await expect(sample.getByRole('status')).toHaveText(
    'Could not copy. Select the code to copy it manually.',
  )
})

test('a failed code sample fetch can be retried', async ({ page }) => {
  const url = '**/articles/test/shell-example.json'
  await page.route(url, (route) => route.fulfill({ status: 503 }), { times: 1 })
  await page.goto('/post/test')

  await expect(page.getByText('Code sample failed to load.')).toBeVisible()
  await page.getByRole('button', { name: 'Retry loading code sample' }).press('Enter')
  await expect(page.getByText('mkdir foo')).toBeVisible()
  await expect(page.getByText('Code sample failed to load.')).toHaveCount(0)
  await page.keyboard.press('Tab')
  await expect(page.locator('pre.code-wrapper').filter({ hasText: 'mkdir foo' })).toBeFocused()
})

test('long lines scroll horizontally with the keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/post/test')

  const sample = page.locator('.code-sample').filter({ hasText: /left click to move window/ })
  const code = sample.locator('pre.code-wrapper')
  await expect(code).toHaveAttribute('tabindex', '0')
  await code.press('ArrowRight')
  await expect.poll(() => code.evaluate((pre) => pre.scrollLeft)).toBeGreaterThan(0)
  await page.keyboard.press('Tab')
  await expect(sample.getByRole('button', { name: 'Copy code', exact: true })).toBeFocused()
})
