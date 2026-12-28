import { test, expect } from '@playwright/test';

test('the footer opens the privacy policy and the terms at the top', async ({ page }) => {
  await page.goto('/');
  for (const name of ['Privacy policy', 'Terms of service']) {
    await page.locator('.footer').getByRole('link', { name }).click();
    await expect(page.getByRole('heading', { level: 1, name })).toBeInViewport();
  }
});

test('the sign-up form links to both pages', async ({ page }) => {
  await page.goto('/auth?mode=register');
  const form = page.locator('.form-note');
  await expect(form.getByRole('link', { name: 'privacy policy' })).toHaveAttribute('href', '/privacy');
  await expect(form).toContainText('16 or older');
  await expect(form.getByRole('link', { name: 'terms' })).toHaveAttribute('href', '/terms');
});

test('the fonts load without another website', async ({ page, baseURL }) => {
  const elsewhere: string[] = [];
  page.on('request', (request) => {
    if (/^https?:/.test(request.url()) && !request.url().startsWith(baseURL!)) elsewhere.push(request.url());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const loaded = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replaceAll('"', '')));
  expect(new Set(loaded)).toEqual(new Set(['Inter', 'Poppins']));
  expect(elsewhere).toEqual([]);
});
