import { test as setup, expect } from '@playwright/test';
import { ENV } from '../../utils/env';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto(ENV.BASE_URL);

  await page.locator('input[name="username"]').fill(ENV.USERNAME);

  await page.locator('input[name="password"]').fill(ENV.PASSWORD);

  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({
    path: authFile,
  });
});