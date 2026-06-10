import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base/BasePage';
import { expect } from '@playwright/test';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);

    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
  }

   
async login(username: string, password: string) {
  // ✅ LOG HERE (before clicking login)
  console.log('LOGIN ATTEMPT');
  await this.usernameInput.waitFor({ state: 'visible' });

  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);

  await Promise.all([
    this.page.waitForURL('**/dashboard**', { timeout: 15000 }),
    this.loginButton.click()
  ]);

  await expect(this.page.locator('aside')).toBeVisible();
}
}
    // IMPORTANT: wait for navigation after login
    
