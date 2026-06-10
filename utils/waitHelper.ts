import { Locator, expect } from '@playwright/test';

export async function waitForVisible(locator: Locator) {
  await expect(locator).toBeVisible();
}