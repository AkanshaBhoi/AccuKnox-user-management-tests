const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

test('Complete User Management E2E Flow', async ({ page }) => {

    // ---------- Open Login Page ----------
    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        {
            waitUntil: 'domcontentloaded'
        }
    );

    // ---------- Login ----------
    const loginPage = new LoginPage(page);

    await loginPage.login('Admin', 'admin123');

    // ---------- Validate Dashboard ----------
    await expect(
        page.locator('h6')
    ).toContainText('Dashboard');

    // ---------- Open Admin Page ----------
    const adminMenu = page.locator(
        '//span[text()="Admin"]'
    );

    await adminMenu.waitFor({
        state: 'visible',
        timeout: 15000
    });

    await adminMenu.click();

    // ---------- Wait For Admin Page ----------
    await expect(
        page.locator('h5')
    ).toContainText('System Users', {
        timeout: 15000
    });

    // ---------- Test Data ----------
    const username = `Pinu${Date.now()}`;

    const updatedUsername = `UpdatedPinu${Date.now()}`;

    const password = 'Admin@123';

    // ---------- Add User ----------
    const addButton = page.locator(
        '//button[normalize-space()="Add"]'
    );

    await addButton.waitFor({
        state: 'visible',
        timeout: 15000
    });

    await addButton.click();

    // ---------- Validate Add User Page ----------
    await expect(
        page.getByRole('heading', {
            name: 'Add User'
        })
    ).toBeVisible();

    // ---------- User Role ----------
    await page.locator('.oxd-select-text')
        .nth(0)
        .click();

    await page.getByRole('option', {
        name: 'Admin'
    }).click();

    // ---------- Employee Name ----------
    const employeeField =
        page.getByPlaceholder('Type for hints...');

    await employeeField.fill('Ranga');

    await page.locator('.oxd-autocomplete-option')
        .filter({
            hasText: 'Ranga Akunuri'
        })
        .click();

    // ---------- Status ----------
    await page.locator('.oxd-select-text')
        .nth(1)
        .click();

    await page.getByRole('option', {
        name: 'Enabled'
    }).click();

    // ---------- Username ----------
    const usernameField = page.locator(
        '//label[text()="Username"]/../following-sibling::div/input'
    );

    await usernameField.fill(username);

    // ---------- Password ----------
    const passwordField = page.locator(
        '//label[text()="Password"]/../following-sibling::div/input'
    );

    await passwordField.fill(password);

    // ---------- Confirm Password ----------
    const confirmPasswordField = page.locator(
        '//label[text()="Confirm Password"]/../following-sibling::div/input'
    );

    await confirmPasswordField.fill(password);

    // ---------- Save User ----------
    await page.getByRole('button', {
        name: 'Save'
    }).click();

    // ---------- Validate User Saved ----------
    await expect(
        page.locator('.oxd-toast-content')
    ).toContainText('Success', {
        timeout: 15000
    });

    // ---------- Wait For User List ----------
    await expect(
        page.locator('.oxd-table-body')
    ).toBeVisible({
        timeout: 15000
    });

    // ---------- Search User ----------
    const searchField = page.locator(
        '//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
    ).first();

    await searchField.waitFor({
        state: 'visible',
        timeout: 10000
    });

    // Clear field safely
    await searchField.fill('');

    // Search username
    await searchField.fill(username);

    // ---------- Click Search ----------
    await page.getByRole('button', {
        name: 'Search'
    }).click();

    // ---------- Validate User Exists ----------
    await expect(
        page.locator('.oxd-table-body')
    ).toContainText(username);

    // ---------- Edit User ----------
    await page.locator(
        'button i.bi-pencil-fill'
    ).first().click();

    // ---------- Validate Edit User ----------
    await expect(
        page.getByRole('heading', {
            name: 'Edit User'
        })
    ).toBeVisible();

    // ---------- Edit Username ----------
    const editUsernameField = page.locator(
        '//label[text()="Username"]/../following-sibling::div/input'
    );

    // Clear existing username
    await editUsernameField.fill('');

    // Fill updated username
    await editUsernameField.fill(updatedUsername);

    // ---------- Save Updated User ----------
    await page.getByRole('button', {
        name: 'Save'
    }).click();

    // ---------- Validate Update ----------
    await expect(
        page.locator('.oxd-toast-content')
    ).toContainText('Success', {
        timeout: 15000
    });

    // ---------- Go Back To Admin Page ----------
    const adminMenuAfterEdit = page.locator(
        '//span[text()="Admin"]'
    );

    await adminMenuAfterEdit.click();

    // ---------- Wait For Admin Page ----------
    await expect(
        page.locator('h5')
    ).toContainText('System Users', {
        timeout: 15000
    });

    // ---------- Wait For Search Field ----------
    const updatedSearchField = page.locator(
        '//label[text()="Username"]/ancestor::div[contains(@class,"oxd-input-group")]//input'
    ).first();

    await updatedSearchField.waitFor({
        state: 'visible',
        timeout: 10000
    });

    // Clear updated search field safely
    await updatedSearchField.fill('');

    // Search updated username
    await updatedSearchField.fill(updatedUsername);

    // ---------- Search ----------
    await page.getByRole('button', {
        name: 'Search'
    }).click();

    // ---------- Validate Updated User ----------
    await expect(
        page.locator('.oxd-table-body')
    ).toContainText(updatedUsername);

    // ---------- Delete User ----------
    await page.locator(
        'button i.bi-trash'
    ).first().click();

    // ---------- Confirm Delete ----------
    await page.getByRole('button', {
        name: 'Yes, Delete'
    }).click();

    // ---------- Validate Delete ----------
    await expect(
        page.locator('.oxd-toast-content')
    ).toContainText('Success', {
        timeout: 15000
    });

    // ---------- Search Deleted User ----------
    await updatedSearchField.fill('');

    await updatedSearchField.fill(updatedUsername);

    await page.getByRole('button', {
        name: 'Search'
    }).click();

    // ---------- Validate No Records ----------
await expect(
    page.locator('.orangehrm-horizontal-padding')
).toContainText('No Records Found');

});