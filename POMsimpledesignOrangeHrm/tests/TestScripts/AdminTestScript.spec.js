const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageAction/LoginPageAction.spec.js');
const { BaseClass } = require("../BaseLibrary/BaseClass.spec.js");
const { AdminAction } = require('../PageAction/AdminPageAction.spec.js');



test.describe('Login Tests', () => {
  test('Valid login test', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    const adminActionRef = new AdminAction(page,expect);
    
    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.waitforsometime(1000);
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.waitforsometime(1000);
    await loginActionRef.clickonloginbutton();

  
    await adminActionRef.gotoadmintab()
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonusermanagement()
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonusers()
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.enterusername('Bharga')
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonuserrole('Admin')
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.enteremployeename('James Butler')
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonstatus('Enabled')
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonsearchbutton()
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickondeletebutton();
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.clickonyes()
    await loginActionRef.waitforsometime(1000);
    await adminActionRef.deleteusingcheckbox()
    await loginActionRef.waitforsometime(1000);
    await loginActionRef.closebrowser();
    
  });

});