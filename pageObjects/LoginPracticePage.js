class LoginPracticePage {
    constructor(page) {
        this.page = page;
        this.username = page.getByLabel('Username:');
        this.password = page.getByLabel('Password:');
        this.termsCheckbox = page.getByRole('checkbox', { name: 'I Agree to the terms and conditions' });
        this.signInButton = page.getByRole('button', { name: 'Sign In' });
    }

    async launchWebsite() {
        await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    }

    async signIn(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.termsCheckbox.check();
        await Promise.all([
            this.page.waitForURL('**/angularpractice/shop'),
            this.signInButton.click(),
        ]);
    }
}

module.exports = { LoginPracticePage };
