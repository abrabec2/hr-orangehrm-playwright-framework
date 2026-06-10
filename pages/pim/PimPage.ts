import { Page, Locator, expect } from '@playwright/test';

export class PimPage {
    readonly page: Page;

    readonly pimMenu: Locator;
    readonly addEmployeeMenu: Locator;

    constructor(page: Page) {
        this.page = page;

        // PIM module menu
        this.pimMenu = page.getByRole('link', { name: 'PIM' });

        // Add Employee submenu
        this.addEmployeeMenu = page.getByRole('link', { name: 'Add Employee' });
    }

    /**
     * Navigate to PIM module
     */
    async openPimModule() {
        await this.pimMenu.click();
    }

    /**
     * Navigate to Add Employee page
     */
    async clickAddEmployee() {
        await this.addEmployeeMenu.click();
    }

    /**
     * Navigate to PIM module
    */
    async navigateToPIM() {
        await this.page.getByRole('link', { name: 'PIM' }).click();

    }

}