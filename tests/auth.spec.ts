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

  test('an unconfirmed email address shows how to confirm it', async ({ page }) => {
    await page.route('**/api/auth/login', async (route) => {
      await route.fulfill({ status: 403, json: { title: 'Email not verified' } });
    });

    await page.goto('/auth?mode=login');
    await page.getByTestId('login-email').fill('jane@email.com');
    await page.getByTestId('login-password').fill('secret123');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('check-email')).toContainText('jane@email.com');
  });
});

test.describe('register', () => {
  test('sends a link and allows sending it again after a minute', async ({ page }) => {
    const requests: unknown[] = [];
    await page.route('**/api/auth/register', async (route) => {
      requests.push(route.request().postDataJSON());
      await route.fulfill({ status: 202 });
    });

    await page.clock.install();
    await page.goto('/auth?mode=register');
    await page.getByTestId('register-email').fill('jane@email.com');
    await page.getByTestId('register-button').click();

    await expect(page.getByTestId('check-email')).toContainText('jane@email.com');
    await expect(page.getByTestId('resend-button')).toBeDisabled();

    await page.clock.runFor(60_000);
    await page.getByTestId('resend-button').click();

    await expect.poll(() => requests).toEqual([{ email: 'jane@email.com' }, { email: 'jane@email.com' }]);
    await expect(page.getByTestId('resend-button')).toHaveText(/Send again in/);
  });

  test('too many attempts show an error message', async ({ page }) => {
    await page.route('**/api/auth/register', async (route) => {
      await route.fulfill({ status: 429, json: { error: 'Too many requests' } });
    });

    await page.goto('/auth?mode=register');
    await page.getByTestId('register-email').fill('jane@email.com');
    await page.getByTestId('register-button').click();

    await expect(page.getByTestId('register-error-message')).toContainText('Too many attempts');
  });

  test('invalid email is rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/register', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 202 });
    });

    await page.goto('/auth?mode=register');
    await page.getByTestId('register-email').fill('not-an-email');
    await page.getByTestId('register-button').click();

    await expect(page.getByTestId('register-email-error')).toHaveText('Invalid email format');
    expect(apiWasCalled).toBe(false);
  });
});

test.describe('verify email', () => {
  test('choosing a name and password logs in', async ({ page }) => {
    let request: unknown;
    await page.route('**/api/auth/verify-email', async (route) => {
      request = route.request().postDataJSON();
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/verify-email#token=abc-123');
    await page.getByTestId('verify-name').fill('Jane');
    await page.getByTestId('verify-password').fill('secret123');
    await page.getByTestId('verify-confirm-password').fill('secret123');
    await page.getByTestId('verify-button').click();

    await expect(page).toHaveURL('/taste');
    expect(request).toEqual({ token: 'abc-123', name: 'Jane', password: 'secret123', confirmPassword: 'secret123' });
  });

  test('an old link shows an error message', async ({ page }) => {
    await page.route('**/api/auth/verify-email', async (route) => {
      await route.fulfill({ status: 400, json: { title: 'Invalid verification token' } });
    });

    await page.goto('/verify-email#token=old');
    await page.getByTestId('verify-name').fill('Jane');
    await page.getByTestId('verify-password').fill('secret123');
    await page.getByTestId('verify-confirm-password').fill('secret123');
    await page.getByTestId('verify-button').click();

    await expect(page.getByTestId('verify-error-message')).toContainText('invalid or has expired');
  });

  test('mismatched passwords are rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/verify-email', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/verify-email#token=abc-123');
    await page.getByTestId('verify-name').fill('Jane');
    await page.getByTestId('verify-password').fill('secret123');
    await page.getByTestId('verify-confirm-password').fill('different123');
    await page.getByTestId('verify-button').click();

    await expect(page.getByTestId('verify-confirm-password-error')).toHaveText('Passwords do not match');
    expect(apiWasCalled).toBe(false);
  });
});

test.describe('forgot password', () => {
  test('asks for a link from the login form and allows sending it again after a minute', async ({ page }) => {
    const requests: unknown[] = [];
    await page.route('**/api/auth/forgot-password', async (route) => {
      requests.push(route.request().postDataJSON());
      await route.fulfill({ status: 202 });
    });

    await page.clock.install();
    await page.goto('/auth?mode=login');
    await page.getByTestId('forgot-password-link').click();
    await expect(page).toHaveURL('/forgot-password');
    await page.getByTestId('forgot-email').fill('jane@email.com');
    await page.getByTestId('forgot-button').click();

    // Must not say that the account exists
    await expect(page.getByTestId('check-email')).toContainText('If jane@email.com has an account');
    await expect(page.getByTestId('resend-button')).toBeDisabled();

    await page.clock.runFor(60_000);
    await page.getByTestId('resend-button').click();

    await expect.poll(() => requests).toEqual([{ email: 'jane@email.com' }, { email: 'jane@email.com' }]);
    await expect(page.getByTestId('resend-button')).toHaveText(/Send again in/);
  });

  test('too many attempts show an error message', async ({ page }) => {
    await page.route('**/api/auth/forgot-password', async (route) => {
      await route.fulfill({ status: 429, json: { error: 'Too many requests' } });
    });

    await page.goto('/forgot-password');
    await page.getByTestId('forgot-email').fill('jane@email.com');
    await page.getByTestId('forgot-button').click();

    await expect(page.getByTestId('forgot-error-message')).toContainText('Too many attempts');
  });

  test('invalid email is rejected before reaching the server, and can be corrected', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/forgot-password', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 202 });
    });

    await page.goto('/forgot-password');
    await page.getByTestId('forgot-email').fill('not-an-email');
    await page.getByTestId('forgot-button').click();

    await expect(page.getByTestId('forgot-email-error')).toHaveText('Invalid email format');
    expect(apiWasCalled).toBe(false);

    await page.getByTestId('forgot-email').fill('jane@email.com');
    await page.getByTestId('forgot-email').press('Enter');
    await expect(page.getByTestId('check-email')).toBeVisible();
  });
});

test.describe('reset password', () => {
  test('choosing a new password logs in and drops the used link from the history', async ({ page }) => {
    let request: unknown;
    await page.route('**/api/auth/reset-password', async (route) => {
      request = route.request().postDataJSON();
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/auth?mode=login');
    await page.goto('/reset-password#token=abc-123');
    await page.getByTestId('reset-password').fill('secret123');
    await page.getByTestId('reset-confirm-password').fill('secret123');
    await page.getByTestId('reset-confirm-password').press('Enter');

    await expect(page).toHaveURL('/make-weekplan');
    expect(request).toEqual({ token: 'abc-123', password: 'secret123', confirmPassword: 'secret123' });

    await page.goBack();
    await expect(page).toHaveURL('/auth?mode=login');
  });

  test('an old link shows an error message and the way to a new one', async ({ page }) => {
    await page.route('**/api/auth/reset-password', async (route) => {
      await route.fulfill({ status: 400, json: { title: 'Invalid verification token' } });
    });

    await page.goto('/reset-password#token=old');
    await page.getByTestId('reset-password').fill('secret123');
    await page.getByTestId('reset-confirm-password').fill('secret123');
    await page.getByTestId('reset-button').click();

    await expect(page.getByTestId('reset-error-message')).toContainText('invalid or has expired');
    await page.getByRole('link', { name: 'Get a new one' }).click();
    await expect(page.getByTestId('forgot-title')).toBeVisible();
  });

  test('a password that is too long because of its accents is rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/reset-password', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/reset-password#token=abc-123');
    const tooLong = 'é'.repeat(37);
    await page.getByTestId('reset-password').fill(tooLong);
    await page.getByTestId('reset-confirm-password').fill(tooLong);
    await page.getByTestId('reset-button').click();

    await expect(page.getByTestId('reset-password-error')).toContainText('Password is too long');
    expect(apiWasCalled).toBe(false);
  });

  test('mismatched passwords are rejected before reaching the server', async ({ page }) => {
    let apiWasCalled = false;
    await page.route('**/api/auth/reset-password', async (route) => {
      apiWasCalled = true;
      await route.fulfill({ status: 200, json: fakeUser });
    });

    await page.goto('/reset-password#token=abc-123');
    await page.getByTestId('reset-password').fill('secret123');
    await page.getByTestId('reset-confirm-password').fill('different123');
    await page.getByTestId('reset-button').click();

    await expect(page.getByTestId('reset-confirm-password-error')).toHaveText('Passwords do not match');
    expect(apiWasCalled).toBe(false);
  });
});

test.describe('change email', () => {
  test('is only confirmed after pressing the button', async ({ page }) => {
    const tokens: string[] = [];
    await page.route('**/api/auth/confirm-email-change', async (route) => {
      tokens.push(route.request().postDataJSON().token);
      await route.fulfill({ status: 204 });
    });

    await page.goto('/confirm-email#token=abc-123');
    await expect(page.getByTestId('confirm-email-button')).toBeVisible();
    expect(tokens).toEqual([]);
    await page.getByTestId('confirm-email-button').click();

    await expect(page.getByTestId('confirm-email-done')).toBeVisible();
    expect(tokens).toEqual(['abc-123']);
  });

  test('an old link shows an error message', async ({ page }) => {
    await page.route('**/api/auth/confirm-email-change', async (route) => {
      await route.fulfill({ status: 400, json: { title: 'Invalid verification token' } });
    });

    await page.goto('/confirm-email#token=old');
    await page.getByTestId('confirm-email-button').click();

    await expect(page.getByTestId('confirm-email-error')).toContainText('invalid or has expired');
  });

  test.describe('in the settings', () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((user) => {
        localStorage.setItem('auth-storage', JSON.stringify({ state: { user }, version: 0 }));
      }, fakeUser);
      // Otherwise a backend that runs on this computer logs the fake user out
      await page.route('**/api/users/me/taste', (route) => route.fulfill({
        json: { cuisines: [], diet: null, intolerances: [], dislikedIngredients: [] },
      }));
    });

    test('needs the current password and keeps the old address until the new one is confirmed', async ({ page }) => {
      const requests: unknown[] = [];
      await page.route('**/api/users/me/update', async (route) => {
        requests.push(route.request().postDataJSON());
        await route.fulfill({ status: 200, json: fakeUser });
      });

      await page.goto('/settings/account');
      const password = page.getByTestId('profile-current-password');
      await expect(page.getByPlaceholder('Your email')).toHaveValue('jane@email.com');
      await expect(password).toHaveCount(0);

      await page.getByPlaceholder('Your email').fill('new@email.com');
      await page.getByRole('button', { name: 'Save Changes' }).click();
      await expect(page.getByTestId('profile-current-password-error')).toHaveText('Current password is required');
      expect(requests).toEqual([]);

      await password.fill('secret123');
      await password.press('Enter');

      await expect(page.getByText('open the link we sent to new@email.com')).toBeVisible();
      await expect(page.getByPlaceholder('Your email')).toHaveValue('jane@email.com');
      await expect(password).toHaveCount(0);
      expect(requests).toEqual([{ name: 'Jane', email: 'new@email.com', currentPassword: 'secret123' }]);

      // The password is not remembered
      await page.getByPlaceholder('Your email').fill('new@email.com');
      await expect(password).toHaveValue('');
      await expect(page.getByTestId('profile-current-password-error')).toHaveCount(0);
    });

    test('shows that the password is wrong and allows trying again', async ({ page }) => {
      await page.route('**/api/users/me/update', async (route) => {
        const isRight = route.request().postDataJSON().currentPassword === 'secret123';
        await route.fulfill(isRight
          ? { status: 200, json: fakeUser }
          : { status: 422, json: { title: 'Incorrect password' } });
      });

      await page.goto('/settings/account');
      await page.getByPlaceholder('Your email').fill('new@email.com');
      const password = page.getByTestId('profile-current-password');
      await password.fill('wrong');
      await password.press('Enter');
      await expect(page.getByText('Incorrect current password. Please try again.')).toBeVisible();
      await expect(page.getByPlaceholder('Your email')).toHaveValue('new@email.com');

      await password.fill('secret123');
      await password.press('Enter');
      await expect(page.getByText('open the link we sent to new@email.com')).toBeVisible();
    });

    test('is not needed to change only the name', async ({ page }) => {
      const requests: unknown[] = [];
      await page.route('**/api/users/me/update', async (route) => {
        const request = route.request().postDataJSON();
        requests.push(request);
        await route.fulfill({ status: 200, json: { ...fakeUser, name: request.name } });
      });

      await page.goto('/settings/account');
      await page.getByPlaceholder('Your email').fill('new@email.com');
      await page.getByRole('button', { name: 'Save Changes' }).click();
      await expect(page.getByTestId('profile-current-password-error')).toBeVisible();

      // Typing the current address again takes the question for the password away
      await page.getByPlaceholder('Your email').fill('jane@email.com');
      await expect(page.getByTestId('profile-current-password')).toHaveCount(0);
      for (const name of ['Janet', 'Jo']) {
        await page.getByPlaceholder('Your name').fill(name);
        await page.getByRole('button', { name: 'Save Changes' }).click();
        await expect(page.locator('.profile-avatar-info')).toContainText(name);
      }

      await expect(page.getByText('Changes saved!')).toBeVisible();
      expect(requests).toEqual([{ name: 'Janet' }, { name: 'Jo' }]);
    });
  });
});
