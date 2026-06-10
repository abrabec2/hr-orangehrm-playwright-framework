# OrangeHRM Playwright Automation Framework

## 📌 Project Overview

This project is an end-to-end test automation framework for OrangeHRM using Playwright and TypeScript.  
It follows the Page Object Model (POM) design pattern.

## 🧰 Tech Stack

- **Automation Tool:** Playwright
- **Language:** TypeScript
- **Test Runner:** Playwright Test
- **Reporting:** Playwright HTML Reporter
- **Design Pattern:** Page Object Model (POM)
- **Environment Management:** dotenv (.env)

## 🚀 Key Features
- Login automation
- Add Employee workflow
- Employee search functionality
- Employee verification using unique ID
- Page Object Model implementation


## 📝 Test Scenarios Covered

1. User Login
   - Navigate to the OrangeHRM application.
   - Enter valid login credentials.
   - Verify successful login and redirection to the Dashboard page.

2. Navigate to PIM Module
   - Access the PIM (Personnel Information Management) module from the main menu.
   - Verify that the PIM page is displayed correctly.

3. Add a New Employee
   - Open the Add Employee form.
   - Enter employee details such as first name and last name.
   - Generate and capture a unique Employee ID.
   - Save the employee record.

4. Search for the Employee
   - Navigate to the Employee List page.
   - Search for the newly created employee using the Employee ID.
   - Execute the search operation.

5. Verify Employee Details
   - Validate that the employee appears in the search results.
   - Confirm that the Employee ID matches the generated ID.
   - Ensure the employee record was successfully created and stored in the system.


## 📂 Framework Structure

```text
OrangeHRM-Playwright-Framework/
│
├── pages/
│   ├── LoginPage.ts
│   ├── DashboardPage.ts
│   ├── PIMPage.ts
│   └── AddEmployeePage.ts
│
├── tests/
│   └── employeeWorkflow.spec.ts
│
├── test-data/
│   └── employeeData.json
│
├── utils/
│   ├── testDataGenerator.ts
│   └── constants.ts
│
├── playwright.config.ts
├── package.json
├── .env
└── README.md
Folder Description
Folder/File	Purpose
pages/	Page Object Model classes containing locators and page actions
tests/	Test scripts and business workflows
test-data/	Test data used during execution
utils/	Reusable helper methods and utilities
playwright.config.ts	Playwright configuration settings
.env	Environment-specific configuration
README.md	Project documentation
```

## ▶️ How to Run

```text
Install dependencies:
npm install

Run the tests:
npx playwright test

View the HTML report:
npx playwright show-report

```

## 👤 Contact

Becky Abraham

GitHub: https://github.com/abrabec2
  
