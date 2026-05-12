const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

test.beforeEach(async ({ page }) => {

    test.setTimeout(90000);

    await page.goto(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        { waitUntil: 'networkidle' }
    );

    const loginPage = new LoginPage(page);

    await loginPage.login('Admin', 'admin123');

    await page.waitForURL('**/dashboard/**');

    // Extra stability
    await page.waitForLoadState('networkidle');

});


// Verify Admin Page Opens
test('Verify Admin Page Opens', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    await expect(page).toHaveURL(/admin/);

});


// Search Existing User
test('Search Existing User', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    const usernameField =
        page.locator('(//input[@class="oxd-input oxd-input--active"])[2]');

    await usernameField.fill('Admin');

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.locator('.oxd-table-body'))
        .toContainText('Admin');

});


// Search Invalid User
test('Search Invalid User', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    const usernameField =
        page.locator('(//input[@class="oxd-input oxd-input--active"])[2]');

    await usernameField.fill('WrongUser123');

    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page.locator('body'))
        .toContainText('No Records Found');

});


// Reset Search Functionality
test('Reset Search Functionality', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    const usernameField =
        page.locator('(//input[@class="oxd-input oxd-input--active"])[2]');

    await usernameField.fill('Admin');

    await page.getByRole('button', { name: 'Reset' }).click();

    await expect(usernameField)
        .toHaveValue('', { timeout: 10000 });

});


// Verify Add User Button
test('Verify Add User Button', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'Add' }).click();

    await expect(
        page.getByRole('heading', { name: 'Add User' })
    ).toBeVisible({ timeout: 10000 });

});


// Validate Edit User Button
test('Validate Edit User Button', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    await page.waitForSelector('.bi-pencil-fill', {
        timeout: 10000
    });

    await page.locator('.bi-pencil-fill')
        .first()
        .click();

    await expect(
        page.locator('button[type="submit"]')
    ).toBeVisible({ timeout: 10000 });

});


// Cancel Delete Operation
test('Cancel Delete Operation', async ({ page }) => {

    // Open Admin page
    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    // Wait for table
    await expect(
        page.locator('.oxd-table-body')
    ).toBeVisible({
        timeout: 15000
    });

    // Locate visible delete button
    const deleteButton = page.locator(
        '.bi-trash'
    ).first();

    await expect(deleteButton)
        .toBeVisible({
            timeout: 10000
        });

    // Click delete button
    await deleteButton.click();

    // Wait for delete popup
    const cancelPopup = page.locator(
        '.oxd-dialog-container-default'
    );

    await expect(cancelPopup)
        .toBeVisible({
            timeout: 15000
        });

    // Click No, Cancel
    await page.getByRole('button', {
        name: 'No, Cancel'
    }).click();

    // Validate popup closed
    await expect(cancelPopup)
        .toBeHidden();

});


// Verify System Users Table Visible
test('Verify System Users Table Visible', async ({ page }) => {

    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    await expect(page.locator('.oxd-table-body'))
        .toBeVisible();

});


// Verify Sidebar Menus Visible
test('Verify Sidebar Menus Visible', async ({ page }) => {

    await expect(
        page.locator('.oxd-main-menu-item--name')
            .filter({ hasText: 'Admin' })
    ).toBeVisible();

    await expect(
        page.locator('.oxd-main-menu-item--name')
            .filter({ hasText: 'PIM' })
    ).toBeVisible();

    await expect(
        page.locator('.oxd-main-menu-item--name')
            .filter({ hasText: 'Leave' })
    ).toBeVisible();

    await expect(
        page.locator('.oxd-main-menu-item--name')
            .filter({ hasText: 'Time' })
    ).toBeVisible();

});


// Edit User Details
test('Edit User Details', async ({ page }) => {

    // Open Admin page
    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    // Wait for edit icon
    await page.waitForSelector('.bi-pencil-fill', {
        state: 'visible',
        timeout: 15000
    });

    // Click edit button
    await page.locator('.bi-pencil-fill')
        .first()
        .click();

    // Wait for Username field
    const usernameField = page.locator(
        '//label[text()="Username"]/following::input[1]'
    );

    await expect(usernameField)
        .toBeVisible({ timeout: 10000 });

    // Clear old username
    await usernameField.clear();

    // New unique username
    const updatedUsername =
        'UpdatedUser' + Date.now();

    await usernameField.fill(updatedUsername);

    // Save button
    const saveButton =
        page.locator('button[type="submit"]');

    await expect(saveButton)
        .toBeVisible();

    await saveButton.click();

    // Success validation
    await expect(page.locator('body'))
        .toContainText('Success');

});


// Delete User
test('Delete User', async ({ page }) => {

    // Open Admin page
    await page.locator(
        'span.oxd-main-menu-item--name:has-text("Admin")'
    ).click();

    // Wait for table
    await page.waitForSelector('.oxd-table-body', {
        timeout: 15000
    });

    // Locate visible delete button
    const deleteButton =
        page.locator('.bi-trash').last();

    await expect(deleteButton)
        .toBeVisible();

    // Click delete
    await deleteButton.click();

    // Wait for popup
    const deletePopup = page.locator(
        '.oxd-dialog-container-default'
    );

    await deletePopup.waitFor({
        state: 'visible',
        timeout: 15000
    });

    // Click Yes Delete
    const yesDeleteButton = page.getByRole(
        'button',
        { name: 'Yes, Delete' }
    );

    await yesDeleteButton.click();

    // Wait after delete
    await page.waitForTimeout(3000);

    // Success validation
    await expect(page.locator('body'))
        .toContainText('Success');

});