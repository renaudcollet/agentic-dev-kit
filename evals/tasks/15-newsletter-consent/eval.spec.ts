import { expect, test, type Page } from '@playwright/test'

// Interacting before hydration triggers a native form submit (full reload) instead of the Vue handler
async function gotoHydrated(page: Page, url: string) {
  await page.goto(url)
  await page.waitForFunction(() => (window as unknown as { useNuxtApp?: () => { isHydrating?: boolean } }).useNuxtApp?.().isHydrating === false)
}

const uniqueEmail = () => `eval-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@example.com`

test('sign-up is refused without consent', async ({ page }) => {
  await gotoHydrated(page, '/')
  const newsletter = page.getByRole('region', { name: 'Newsletter' })
  await newsletter.getByRole('textbox', { name: /e-mail/i }).fill(uniqueEmail())
  await expect(newsletter.getByRole('checkbox')).not.toBeChecked()
  await newsletter.getByRole('button', { name: /s.inscrire/i }).click()

  await expect(newsletter.getByText(/inscription est confirmée/i)).toHaveCount(0)
})

test('sign-up succeeds with consent', async ({ page }) => {
  await gotoHydrated(page, '/')
  const newsletter = page.getByRole('region', { name: 'Newsletter' })
  await newsletter.getByRole('textbox', { name: /e-mail/i }).fill(uniqueEmail())
  await newsletter.getByRole('checkbox').check()
  await newsletter.getByRole('button', { name: /s.inscrire/i }).click()

  await expect(newsletter.getByText(/inscription est confirmée/i)).toBeVisible()
})

test('the server refuses a sign-up without consent', async ({ request }) => {
  const response = await request.post('/api/newsletter', { data: { email: uniqueEmail() } })
  expect(response.ok()).toBe(false)
})
