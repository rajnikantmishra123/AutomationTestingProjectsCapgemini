const {baselibraryclass}=require("../baselibrary/baselibraryclass.spec.js")
class pagetestobject{
      /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */

  constructor(page,expect){
    
    this.page=page
    this.expect=expect

    this.pageBody = page.locator('body')
    this.usernameInput = page.locator('[data-test="username"]')
    this.passwordInput = page.locator('[data-test="password"]')
    this.loginButton = page.locator('[data-test="login-button"]')
    this.addBackpackToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]')
    this.checkoutButton = page.locator('[data-test="checkout"]')
    this.firstNameInput = page.locator('[data-test="firstName"]')
    this.lastNameInput = page.locator('[data-test="lastName"]')
    this.postalCodeInput = page.locator('[data-test="postalCode"]')
    this.errorMessageContainer = page.locator('.error-message-container')
    this.continueButton = page.locator('[data-test="continue"]')
    this.finishButton = page.locator('[data-test="finish"]')
    this.orderCompleteHeader = page.locator('.complete-header')
    this.backToProductsButton = page.locator('[data-test="back-to-products"]')

  }

}

module.exports={pagetestobject}
