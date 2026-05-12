class AdminPage {

    constructor(page) {

        this.page = page;

        this.adminMenu = page.locator('//span[text()="Admin"]');

        this.usernameField = page.locator('(//input[@class="oxd-input oxd-input--active"])[2]');

        this.searchButton = page.locator('//button[text()=" Search "]');

        this.resetButton = page.locator('//button[text()=" Reset "]');

        this.addButton = page.locator('//button[text()=" Add "]');

        this.editButton = page.locator('//i[@class="oxd-icon bi-pencil-fill"]');

        this.deleteButton = page.locator('//i[@class="oxd-icon bi-trash"]');

        this.cancelDeleteButton = page.locator('//button[text()=" No, Cancel "]');

        this.confirmDeleteButton = page.locator('//button[text()=" Yes, Delete "]');

        this.systemUsersTable = page.locator('.oxd-table-body');

        this.userRoleDropdown = page.locator('(//div[@class="oxd-select-text-input"])[1]');

        this.statusDropdown = page.locator('(//div[@class="oxd-select-text-input"])[2]');

        this.employeeNameField = page.locator('input[placeholder="Type for hints..."]');

        this.newUsernameField = page.locator('(//input[@class="oxd-input oxd-input--active"])[2]');

        this.newPasswordField = page.locator('(//input[@type="password"])[1]');

        this.confirmPasswordField = page.locator('(//input[@type="password"])[2]');

        this.saveButton = page.locator('//button[@type="submit"]');
    }

    async openAdminPage() {

        await this.adminMenu.click();
    }

    async searchUser(username) {

        await this.usernameField.fill(username);

        await this.searchButton.click();
    }

    async resetSearch() {

        await this.resetButton.click();
    }

    async clickAddButton() {

        await this.addButton.click();
    }

    async clickEditButton() {

        await this.editButton.first().click();
    }

    async clickDeleteButton() {

        await this.deleteButton.first().click();
    }

    async cancelDelete() {

        await this.cancelDeleteButton.click();
    }

    async confirmDelete() {

        await this.confirmDeleteButton.click();
    }

    async addUser(employeeName, username, password) {

        await this.clickAddButton();

        await this.userRoleDropdown.click();

        await this.page.locator('//span[text()="Admin"]').click();

        await this.employeeNameField.fill(employeeName);

        await this.page.waitForTimeout(2000);

        await this.page.keyboard.press('ArrowDown');

        await this.page.keyboard.press('Enter');

        await this.statusDropdown.click();

        await this.page.locator('//span[text()="Enabled"]').click();

        await this.newUsernameField.fill(username);

        await this.newPasswordField.fill(password);

        await this.confirmPasswordField.fill(password);

        await this.saveButton.click();
    }

    async editUsername(newUsername) {

        await this.clickEditButton();

        await this.newUsernameField.clear();

        await this.newUsernameField.fill(newUsername);

        await this.saveButton.click();
    }

    async deleteUser() {

        await this.clickDeleteButton();

        await this.confirmDeleteButton.click();
    }
}

module.exports = AdminPage;