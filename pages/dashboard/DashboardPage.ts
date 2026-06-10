import { expect, Locator, Page } from '@playwright/test';

export class DashboardPage {
    readonly page: Page;
    readonly dashboardHeader: Locator;

    constructor(page: Page) {
        this.page = page;

        // Main dashboard header after login
        this.dashboardHeader = page.getByRole('heading', {
            name: 'Dashboard'
        });
    }

    /**
     * Verify user successfully landed on Dashboard
     */
    async verifyDashboardLoaded() {
        await expect(this.dashboardHeader).toBeVisible({
            timeout: 15000
        });
    }
}