export class HomePage{
    
    constructor(page){
        this.page=page;
        this.loginLink = page.getByRole('link', { name: 'Log in' })
        this.categories = page.locator("//a[@id='cat']/following-sibling::a")
        this.logoutLink = page.getByRole('link', { name: 'Log out' })
        this.products =  page.locator("//div[@id='tbodyid']/descendant::a/child::img")
        this.cartLink = page.locator("//a[@id='cartur']")
    }

    async invokeApplication(){
        await this.page.goto('/')
    }

    async clickOnLoginLink(){
        await this.loginLink.click()
    }

    async getAllCategories(){
        return await this.categories.allInnerTexts()
    }

    async logoutFromApplication(){
        await this.logoutLink.click()
    }
    async getProductsCount(){
        return await this.products.count()
    }
    async clickOnCartLink(){
        await this.cartLink.click()
    }
}