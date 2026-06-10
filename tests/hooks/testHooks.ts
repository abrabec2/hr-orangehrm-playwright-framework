import { test } from '../../fixtures/pageFixture';

test.beforeEach(async ({ page }) => {
  console.log('Starting test...');
});

test.afterEach(async ({ page }) => {
  console.log('Test completed...');
});