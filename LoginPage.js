class LoginPage {

    constructor(page) {

        this.page = page;

        // ---------- Locators ----------
        this.username = page.locator(
            'input[name="username"]'
        );

        this.password = page.locator(
            'input[name="password"]'
        );

        this.loginBtn = page.locator(
            'button[type="submit"]'
        );
    }

    // ---------- Login Method ----------
    async login(username, password) {

        // Wait for username field
        await this.username.waitFor({
            state: 'visible',
            timeout: 10000
        });

        // Fill username
        await this.username.fill(username);

        // Fill password
        await this.password.fill(password);

        // Click login
        await this.loginBtn.click();

        // Small wait for page transition
        await this.page.waitForTimeout(5000);
    }
}

module.exports = LoginPage;