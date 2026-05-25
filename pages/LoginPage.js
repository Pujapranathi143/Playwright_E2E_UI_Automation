export class LoginPage{
    
    constructor(page){
        this.page = page;
        this.usernameInput = page.locator("//input[@id='loginusername']")
        this.passwordInput = page.locator("//input[@id='loginpassword']")
        this.loginButton =  page.getByRole('button', { name: 'Log in' })
    }

    async enterUsername(username){
        await this.usernameInput.fill(username);
    }

    async enterPassword(password){
        await this.passwordInput.fill(password);
    }
    async clickLoginButton(){
        await this.loginButton.click();
    }

    async loginToApplication(username, password){
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }
}