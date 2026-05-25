export class PlaceOrderPage {
    constructor(page){
        this.page = page
        this.placeOrderLink = page.getByRole('button', {name: 'Place Order'})
        this.productrows = page.locator("//table/child::tbody/child::tr")
        this.closeButton = page.locator("//*[@id='orderModalLabel']/following-sibling::button")
        this.DeleteLinks = page.locator("//table/child::tbody/child::tr/descendant::a[normalize-space()='Delete']")
        this.name = page.locator("//input[@id='name']")
        this.country = page.locator("//input[@id='country']")
        this.city = page.locator("//input[@id='city']")
        this.creditCard = page.locator("//input[@id='card']")
        this.month = page.locator("//input[@id='month']")
        this.year = page.locator("//input[@id='year']")
        this.purchaseButton = page.getByRole('button', {name: 'Purchase'})
        this.confirmationMessage = page.locator("//div[contains(@class,'showSweetAlert')]/child::div[5]/following-sibling::h2")
        this.okButton = page.getByRole('button', {name: 'OK'})
    }


    async clickOnPlaceOrderLink(){
        await this.placeOrderLink.click()
    }
    async getCountOfProductsInCart(){
        return await this.productrows.count()
    }
    async clickOnCloseButton(){
        await this.closeButton.click()
    }

    async deleteProductsFromCart(){
        const count = await this.DeleteLinks.count()
        for(let i=0; i<count; i++){
            await this.DeleteLinks.nth(i).click()
        }
    }

    async fillPlaceOrderForm(name, country, city, creditCard, month, year){
        await this.name.fill(name)
        await this.country.fill(country)
        await this.city.fill(city)
        await this.creditCard.fill(creditCard)
        await this.month.fill(month)
        await this.year.fill(year)

        await this.purchaseButton.click()
    }

    async getConfirmationMessage(){
        return await this.confirmationMessage.textContent()
    }

    async clickOnOkButton(){
        await this.okButton.click()
    }
}