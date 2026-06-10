import { expect, Locator, Page } from '@playwright/test';



export class EmployeeListPage {
    readonly page: Page;
    readonly employeeListHeader;

    constructor(page: Page) {
        this.page = page;
        this.employeeListHeader = this.page.getByText('Employee Information');
    }


    // -------------------------
    // Search employee by name
    // -------------------------
    async searchEmployee(employeeName: string) {
        await this.page.getByRole('textbox').first().fill(employeeName);

        // -------------------------
        // Click Search button
        // -------------------------
        await this.page.getByRole('button', { name: 'Search' }).click();

        // Wait for results table to load
        await this.page.waitForLoadState('networkidle');
    }

    // -------------------------
    // Verify employee appears in search results
    // -------------------------

    async verifyEmployeeExists(employeeId: string) {


        // -------------------------
        // Find employee by unique ID (stable locator)
        // -------------------------
        const employeeRow = this.page.getByRole('row', { name: new RegExp(employeeId, 'i') });

        await expect(employeeRow.first()).toBeVisible({
            timeout: 10000
        });


    }
}
