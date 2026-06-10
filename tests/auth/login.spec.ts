import { test, expect } from '../../fixtures/pageFixture';
import { ENV } from '../../utils/env';

test('User should login successfully @smoke', async ({
  page,
  loginPage,
  dashboardPage
}) => {

  // Step 1: Open application
  await page.goto(ENV.BASE_URL);

  // Step 2: Login
  await loginPage.login(ENV.USERNAME, ENV.PASSWORD);

  // Step 3: Debug URL (optional but useful)
  console.log('Current URL:', await page.url());

  // Step 4: Validate login success
  await expect(dashboardPage.dashboardHeader).toBeVisible();
});