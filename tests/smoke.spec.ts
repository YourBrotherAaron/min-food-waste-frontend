import { test, expect } from '@playwright/test';

test('login form renders', async ({ page }) => {
  await page.goto('/auth?mode=login');

  await expect(page.getByTestId('login-title')).toBeVisible();
  await expect(page.getByTestId('login-email')).toHaveAttribute('placeholder', 'Jane@email.com');
  await expect(page.getByTestId('login-password')).toHaveAttribute('placeholder', 'Password');
  await expect(page.getByTestId('login-button')).toBeVisible();
});

test('register form renders', async ({ page }) => {
  await page.goto('/auth?mode=register');

  await expect(page.getByTestId('register-title')).toBeVisible();
  await expect(page.getByTestId('register-name')).toHaveAttribute('placeholder', 'Jane');
  await expect(page.getByTestId('register-email')).toHaveAttribute('placeholder', 'Jane@email.com');
  await expect(page.getByTestId('register-password')).toHaveAttribute('placeholder', 'Password');
  await expect(page.getByTestId('register-confirm-password')).toHaveAttribute('placeholder', 'Confirm password');
  await expect(page.getByTestId('register-button')).toBeVisible();
});

test('protected page redirects to /auth when logged out', async ({ page }) => {
  await page.goto('/favorites');

  await expect(page).toHaveURL('/auth');
});

test('unknown URL lands on not-found page', async ({ page }) => {
  await page.goto('/some-nonsense-url');

  await expect(page).toHaveURL('/not-found');
});