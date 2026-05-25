import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {HomePage} from '../pages/HomePage'
import {AddToCartPage} from '../pages/AddToCartPage'
import {PlaceOrderPage} from '../pages/PlaceOrderPage'
import loginData from '../testdata/logindata.json'
import {faker} from '@faker-js/faker'

test.beforeEach('Invoke Application and Login', async ({ page }) => {
    const homePage = new HomePage(page)
    const loginPage = new LoginPage(page)

    await homePage.invokeApplication()
    await homePage.clickOnLoginLink()
    await loginPage.loginToApplication(loginData.username, loginData.password)

})

test('Verify that user is able to see 3 categories - Phones, Laptops and Monitors', {tag: ['@smoke', '@regression']}, async ({ page }) => {
    const homePage = new HomePage(page)
    const expCategories = ['Phones', 'Laptops', 'Monitors']
    const actCategories = await homePage.getAllCategories()

    expect(actCategories).toEqual(expCategories)
})

test('Verify that filtering of products based on categories is working fine', {tag: ['@smoke', '@regression']}, async ({ page }) => {
    const products = ['Phones', 'Laptops', 'Monitors']
    const expNoOfProducts = [7,6,2]
    let actNoOfProducts = []
    const homePage = new HomePage(page)
    for (const product of products) {
        await page.getByRole('link', {name: `${product}`}).click()
        await page.waitForTimeout(3000)
        const count = await homePage.getProductsCount()
        actNoOfProducts.push(count)
    }

    expect(expNoOfProducts).toEqual(actNoOfProducts)

})

test.only('Verify that user is able to add a product to cart and place the order successfully', {tag: ['@smoke', '@regression', '@e2e']}, async ({ page }) => {
    const homePage = new HomePage(page)
    const addToCartPage = new AddToCartPage(page)
    await page.locator("//div[@id='tbodyid']/descendant::a/child::img").first().click()   

    await addToCartPage.clickOnAddToCartLink()
    await homePage.clickOnCartLink()
    await page.waitForTimeout(3000)
    const placeOrderPage = new PlaceOrderPage(page)
    expect(await placeOrderPage.getCountOfProductsInCart()).toBe(1)
    await placeOrderPage.clickOnPlaceOrderLink()

    const name = faker.person.fullName()
    const country = faker.location.country()
    const city = faker.location.city()
    const creditCard = faker.finance.creditCardNumber()
    const month = faker.date.month({length: '2'})
    const year = faker.date.future().getFullYear().toString()

    await placeOrderPage.fillPlaceOrderForm(name, country, city, creditCard, month, year)

    expect(await placeOrderPage.getConfirmationMessage()).toBe('Thank you for your purchase!')

    await placeOrderPage.clickOnOkButton()
    await placeOrderPage.clickOnCloseButton()

})

test.afterEach('Logout from the application', async ( {page} ) => {
    const homePage = new HomePage(page)
    await homePage.logoutFromApplication()
})