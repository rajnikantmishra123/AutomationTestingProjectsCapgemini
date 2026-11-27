const { pagetestobject } = require("../pageobject/pagetestobject.spec")

class pagetestaction {
  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page, expect) {
    this.pageObject = new pagetestobject(page, expect)
  }

  async openSauceDemo() {
    await this.pageObject.page.goto('https://www.saucedemo.com/')
  
  }

  async login(username, password) {
    await this.pageObject.usernameInput.fill(username)
    await this.pageObject.passwordInput.fill(password)
    await this.pageObject.loginButton.click()
  }

  async addBackpackToCart() {
    await this.pageObject.addBackpackToCartButton.click()
  }

  async openShoppingCart() {
    await this.pageObject.shoppingCartLink.click()
  }

  async startCheckout() {
    await this.pageObject.checkoutButton.click()
  }

  async fillCheckoutDetails(firstName, lastName, postalCode) {
    await this.pageObject.firstNameInput.fill(firstName)
    await this.pageObject.lastNameInput.fill(lastName)
    await this.pageObject.postalCodeInput.fill(postalCode)
  }

  async continueCheckout() {
    await this.pageObject.continueButton.click()
  }

  async finishCheckout() {
    await this.pageObject.finishButton.click()
  }

  async expectOrderComplete() {
    await this.pageObject.expect(this.pageObject.orderCompleteHeader)
      .toHaveText('Thank you for your order!')
  }

  async returnToProducts() {
    await this.pageObject.backToProductsButton.click()
  }
}

module.exports = { pagetestaction }