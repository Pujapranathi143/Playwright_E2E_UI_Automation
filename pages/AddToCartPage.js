export class AddToCartPage{
constructor(page)
{
    this.page = page;
    this.addToCartLink = page.getByRole('link', {name: 'Add to cart'})
}

async clickOnAddToCartLink(){
    this.page.on('dialog', async dialog =>{
        expect(dialog.type()).toBe('alert')
        expect(dialog.message()).toBe('product added')
        await dialog.accept()
    })

    await this.addToCartLink.click()
}



}