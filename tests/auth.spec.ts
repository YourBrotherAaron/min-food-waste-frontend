import { test, expect } from '@playwright/test';

const fakeUser = { id: 1, name: 'Jane', email: 'jane@email.com' };

test.describe('login', () => {
  test('successful login redirects to /make-weekplan', async ({ page }) => {
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=login');
    await page.getByTestId('login-email').fill('jane@email.com');
    await page.getByTestId('login-password').fill('secret123');
    await page.getByTestId('login-button').click();

    await expect(page).toHaveURL('/make-weekplan');
  });

  test('wrong credentials show an error message', async ({ page }) => {
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({ status: 401, json: { message: 'Unauthorized' } });
    });

    await page.goto('/auth?mode=login');
    await page.getByTestId('login-email').fill('jane@email.com');
    await page.getByTestId('login-password').fill('wrong-password');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('login-error-message')).toHaveText('Email or password is incorrect.');
    await expect(page).toHaveURL('/auth?mode=login');
  });

  test('invalid email is rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/login', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=login');
    await page.getByTestId('login-email').fill('not-an-email');
    await page.getByTestId('login-password').fill('secret123');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('login-email-error')).toHaveText('Invalid email format');
    expect(apiWasCalled).toBe(false);
  });
});

test.describe('register', () => {
  test('successful registration redirects to /make-weekplan', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=register');
    await page.getByTestId('register-name').fill('Jane');
    await page.getByTestId('register-email').fill('jane@email.com');
    await page.getByTestId('register-password').fill('secret123');
    await page.getByTestId('register-confirm-password').fill('secret123');
    await page.getByTestId('register-button').click();

    await expect(page).toHaveURL('/make-weekplan');
  });

  test('existing email shows a duplicate-account error', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({ status: 409, json: { message: 'Conflict' } });
    });

    await page.goto('/auth?mode=register');
    await page.getByTestId('register-name').fill('Jane');
    await page.getByTestId('register-email').fill('taken@email.com');
    await page.getByTestId('register-password').fill('secret123');
    await page.getByTestId('register-confirm-password').fill('secret123');
    await page.getByTestId('register-button').click();

    await expect(page.getByTestId('register-error-message')).toHaveText('An account with this email already exists.');
  });

  test('mismatched passwords are rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/register', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=register');
    await page.getByTestId('register-name').fill('Jane');
    await page.getByTestId('register-email').fill('jane@email.com');
    await page.getByTestId('register-password').fill('secret123');
    await page.getByTestId('register-confirm-password').fill('different123');
    await page.getByTestId('register-button').click();

    await expect(page.getByTestId('register-confirm-password-error')).toHaveText('Passwords do not match');
    expect(apiWasCalled).toBe(false);
  });
});
