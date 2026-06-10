import { expect, Locator, Page } from '@playwright/test';

/**
 * AddEmployeePage
 * Handles employee creation flow in OrangeHRM PIM module
 */
export class AddEmployeePage {
    readonly page: Page;

    // Locators for Add Employee form
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly employeeIdInput: Locator;
    readonly saveButton: Locator;

    // Locator for validation after successful save
    readonly personalDetailsHeader: Locator;

    constructor(page: Page) {
        this.page = page;

        // First Name field
        this.firstNameInput = page.locator('input[name="firstName"]');

        // Last Name field
        this.lastNameInput = page.locator('input[name="lastName"]');

        /**
         * Employee ID field
         * Uses label-based grouping for stability across browsers
         */
        this.employeeIdInput = page.locator(
            'div.oxd-input-group:has(label:text("Employee Id")) input'
        );

        // Save button on Add Employee page
        this.saveButton = page.getByRole('button', { name: 'Save' });

        // Header visible after successful employee creation
        this.personalDetailsHeader = page.getByRole('heading', {
            name: 'Personal Details'
        });

    }

    /**
     * Enter first name of employee
     */
    async enterFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }

    /**
     * Enter last name of employee
     */
    async enterLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }

    /**
     * Enter Employee ID
     * Note: OrangeHRM allows max 10 characters
     */
    async enterEmployeeId(employeeId: string) {
        await this.employeeIdInput.waitFor({ state: 'visible' });

        await expect(this.employeeIdInput).toBeEditable();

        // Clear auto-generated value (if any)
        await this.employeeIdInput.fill('');

        // Enter custom Employee ID
        await this.employeeIdInput.fill(employeeId);
    }

    /**
     * Click Save button to submit employee form
     */
    async clickSave() {
        await this.saveButton.click();
    }

    /**
     * Complete Add Employee workflow
     * - Fill form
     * - Save employee
     * - Validate successful creation
     */
    async addEmployee(
        firstName: string,
        lastName: string,
        employeeId: string
    ) {
        // Fill employee details
        await this.enterFirstName(firstName);
        await this.enterLastName(lastName);
        await this.enterEmployeeId(employeeId);
        await expect(this.employeeIdInput).toHaveValue(employeeId);
        // Submit form
        await this.clickSave();

        // Verify navigation to Personal Details page
        await expect(this.personalDetailsHeader).toBeVisible({
            timeout: 15000
        });
    }
}