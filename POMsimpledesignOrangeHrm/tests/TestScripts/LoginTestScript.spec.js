const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageAction/LoginPageAction.spec.js');
const { BaseClass } = require("../BaseLibrary/BaseClass.spec.js");


test.describe('Login Tests', () => {
  test('Valid login test', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);

    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.waitforsometime(3);
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.waitforsometime(3);
    await loginActionRef.clickonloginbutton();
    await loginActionRef.closebrowser();
    
  });

});