const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

test('Valid Login Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new LoginPage(page);

    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/dashboard/);

});

test('Invalid Username Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new LoginPage(page);

    await loginPage.login('WrongAdmin', 'admin123');

    await expect(page.locator('.oxd-alert-content-text'))
        .toContainText('Invalid credentials');

});

test('Invalid Password Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const loginPage = new LoginPage(page);

    await loginPage.login('Admin', 'wrongpassword');

    await expect(page.locator('.oxd-alert-content-text'))
        .toContainText('Invalid credentials');

});

test('Empty Username Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('button[type="submit"]').click();

    await expect(page.locator('.oxd-input-field-error-message'))
        .toContainText('Required');

});

test('Empty Password Test', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.locator('input[name="username"]').fill('Admin');

    await page.locator('button[type="submit"]').click();

    await expect(page.locator('.oxd-input-field-error-message'))
        .toContainText('Required');

});