const { BaseClass } = require('../BaseLibrary/BaseClass.spec.js');

class InfoObject extends BaseClass {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
    */
    
    constructor(page, expect) {
          
        super(page, expect);
        this.TabInfoPage = this.page.locator("xpath=//a[contains(@href,'MyDetails')]")
        this.SubTabPersonalDetails = this.page.locator("xpath=//a[contains(@href,'PersonalDetails')]")
        this.FirstName = this.page.locator("xpath=//input[@name='firstName']")
        this.MiddleName = this.page.locator("xpath=//input[@name='middleName']")
        this.LastName = this.page.locator("xpath=//input[@name='lastName']")
        this.EmployeeId = this.page.locator("xpath=//label[text()='Employee Id']//parent::div//following-sibling::div//input")
        this.OtherId = this.page.locator("xpath=//label[text()='Other Id']//parent::div//following-sibling::div//input")
        this.DriverLicense = this.page.locator("xpath=//label[text()=\"Driver's License Number\"]//parent::div//following-sibling::div//input")
        //
        this.DrivingLicenseicon = this.page.locator("xpath=//label[text()='License Expiry Date']//parent::div//following-sibling::div//child::i")
        this.DrivingLicensedate = this.page.locator("xpath= //div[@class='oxd-calendar-date' and text()='3']")
        this.DrivingLicensemonthicon=this.page.locator("xpath= //li[@class='oxd-calendar-selector-month']//i")
        this.DrivingLicensemonth = this.page.locator("xpath= //li[text()='September']")
        this.DrivingLicenseyearicon=this.page.locator("xpath= //li[@class='oxd-calendar-selector-year']//i")
        this.DrivingLicenseyear = this.page.locator("xpath= //li[text()='2023']")
        //
        this.NationalityDropdown = this.page.locator("xpath=//label[text()='Nationality']//parent::div//following-sibling::div//i")
        this.Nation = this.page.locator("xpath=//span[text()='Indian']")
        this.MaritalStatusDropdown = this.page.locator("xpath=//label[text()='Marital Status']//parent::div//following-sibling::div//i")
        this.MaritalStatus = this.page.locator("xpath=//span[text()='Single']")
        //
        this.DateofBirthicon = this.page.locator("xpath= //label[text()='Date of Birth']//parent::div//following-sibling::div//child::i")
        this.DateofBirthdate = this.page.locator("xpath= //div[@class='oxd-calendar-date' and text()='3']")
        this.DateofBirthmonthicon=this.page.locator("xpath= //li[@class='oxd-calendar-selector-month']//i")
        this.DateofBirthmonth = this.page.locator("xpath= //li[text()='October']")
        this.DateofBirthyearicon = this.page.locator("xpath= //li[@class='oxd-calendar-selector-year']//i")
        this.DateofBirthyear = this.page.locator("xpath= //li[text()='2024']")
        //
        this.radioGenderMale = this.page.locator("xpath=//label[text()='Male']")
        this.radioGenderFemale = this.page.locator("xpath=//label[text()='Female']")
        this.btnSavePersonal = this.page.locator("xpath=//p[text()=' * Required']//parent::div//child::button[@type='submit']")
        // this.updatedsuccessfully = this.page.locator("xpath= A")
    }
}

module.exports = { InfoObject };
