class LoginPage {

    constructor(page) {
        this.page = page;
        this.username = page.locator('#userEmail');
        this.password = page.locator('#userPassword');
        this.btnLogin = page.locator('#login');
    }

    async launchWebsite() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await this.page.waitForLoadState();

    }

    async validLogin(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.btnLogin.click();
        await this.page.waitForLoadState('networkidle');
    }
}
module.exports = { LoginPage }