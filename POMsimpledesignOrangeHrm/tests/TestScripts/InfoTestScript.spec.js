const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageAction/LoginPageAction.spec.js');
const { BaseClass } = require('../BaseLibrary/BaseClass.spec.js');
const {InfoAction} = require('../PageAction/InfoPageAction.spec.js');
const { log } = require('node:console');


    
test.describe('Info Tests', () => {
    test('Valid login test with Info Module', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    const infoActionRef = new InfoAction(page,expect)

try{
    await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await loginActionRef.enterusername('admin');
    await loginActionRef.waitforsometime(1000)
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.waitforsometime(1000)
    await loginActionRef.clickonloginbutton();  
    await loginActionRef.waitforsometime(1000)

    await infoActionRef.gotoInfoTab()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.gotoPersonalDetailsTab()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.employeeFullName("Rajnikant", " ", "Mishra")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterEmployeeId("1008")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterOtherId("68678")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterDrivingLicense("BP875AD651")
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterDrivingLicenseNumber()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectNatioanlity()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectMaritalStatus()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.enterdateofbirth()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.selectGender()
    await loginActionRef.waitforsometime(1000)
    await infoActionRef.clicksavebutton()
    

} finally{
    await loginActionRef.closebrowser();
}

  });
  
});
