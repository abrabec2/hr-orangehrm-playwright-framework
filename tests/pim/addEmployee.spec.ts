import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/auth/LoginPage';
import { DashboardPage } from '../../pages/dashboard/DashboardPage';
import { PimPage } from '../../pages/pim/PimPage';
import { AddEmployeePage } from '../../pages/pim/AddEmployeePage';
import { EmployeeListPage } from '../../pages/pim/EmployeeListPage';

/**
 * End-to-end test:
 * Login → Navigate to PIM → Add Employee → Verify creation
 */

test('Add employee successfully', async ({ page }) => {

    // -------------------------
    // Page Object Initialization
    // -------------------------
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PimPage(page);
    const addEmployeePage = new AddEmployeePage(page);
    const employeeListPage = new EmployeeListPage(page);

    // -------------------------
    // Test Data
    // -------------------------
    const firstName = 'John';
    const lastName = 'Wick';

    // Employee ID must be <= 10 characters in OrangeHRM
    const employeeId = `EMP${Date.now().toString().slice(-6)}`;

    // -------------------------
    // Step 0: Open Application
    // -------------------------
    await page.goto(process.env.BASE_URL!);

    // -------------------------
    // Step 1: Login
    // -------------------------
    await loginPage.login(
        process.env.HRM_USERNAME!,
        process.env.HRM_PASSWORD!
    );

    // Verify dashboard loaded
    await dashboardPage.verifyDashboardLoaded();

    // -------------------------
    // Step 2: Navigate to PIM → Add Employee
    // -------------------------
    await pimPage.openPimModule();
    await pimPage.clickAddEmployee();


    // -------------------------
    // Step 3: Generate full employee name for reuse
    // -------------------------
    const employeeName = `${firstName} ${lastName}`;
    // -------------------------
    // Step 4: Add Employee
    // -------------------------
    await addEmployeePage.addEmployee(
        firstName,
        lastName,
        employeeId
    );

    // -------------------------
    // Step 5: Validation
    // -------------------------
    await expect(
        addEmployeePage.personalDetailsHeader
    ).toBeVisible({
        timeout: 15000
    });

    // -------------------------
    // Step 6: Navigate to PIM module
    // -------------------------
    await pimPage.navigateToPIM();

    // -------------------------
    // Step 7: Wait for Employee List page to be visible
    // -------------------------
    //

    await expect(employeeListPage.employeeListHeader).toBeVisible();


    // -------------------------
    // Step 8: Search created employee in PIM
    // -------------------------
    await employeeListPage.searchEmployee(employeeName);

    // -------------------------
    // Step 9: Verify employee appears in search results
    // -------------------------
    await employeeListPage.verifyEmployeeExists(employeeId);

});