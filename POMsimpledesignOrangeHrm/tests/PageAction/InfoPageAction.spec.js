const { InfoObject } = require('../PageObjects/InfoPageObject.spec.js');

class InfoAction extends InfoObject{
      
      /**
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
    */

        constructor(page,expect){
          
           super(page,expect)

         }

        async gotoInfoTab(){
            // await this.TabInfoPage.scrollIntoViewIfNeeded()
            await this.TabInfoPage.click()
        }

        async gotoPersonalDetailsTab(){
            // await this.SubTabPersonalDetails.scrollIntoViewIfNeeded()
            await this.SubTabPersonalDetails.click()
        }

        async employeeFullName(first,middle,last){
            // await this.FirstName.scrollIntoViewIfNeeded()
            await this.FirstName.fill(first)
            // await this.MiddleName.scrollIntoViewIfNeeded()
            await this.MiddleName.fill(middle)
            // await this.LastName.scrollIntoViewIfNeeded()
            await this.LastName.fill(last)
        }

        async enterEmployeeId(id){
            // await this.EmployeeId.scrollIntoViewIfNeeded()
            await this.EmployeeId.fill(id)
        }

        async enterOtherId(id){
            // await this.OtherId.scrollIntoViewIfNeeded()
            await this.OtherId.fill(id)
        }

        async enterDrivingLicense(No){
            // await this.DriverLicense.scrollIntoViewIfNeeded()
            await this.DriverLicense.fill(No)
        }

        async enterDrivingLicenseNumber(){
            // await this.DrivingLicenseicon.scrollIntoViewIfNeeded()
            await this.DrivingLicenseicon.click()
            // await this.DrivingLicenseyearicon.scrollIntoViewIfNeeded()
            await this.DrivingLicenseyearicon.click()
            // await this.DrivingLicenseyear.scrollIntoViewIfNeeded()
            await this.DrivingLicenseyear.click()
            // await this.DrivingLicensemonthicon.scrollIntoViewIfNeeded()
            await this.DrivingLicensemonthicon.click()
            // await this.DrivingLicensemonth.scrollIntoViewIfNeeded()
            await this.DrivingLicensemonth.click()
            // await this.DrivingLicensedate.scrollIntoViewIfNeeded()
            await this.DrivingLicensedate.click()
        
            
        }

        async selectNatioanlity(){
            // await this.NationalityDropdown.scrollIntoViewIfNeeded()
            await this.NationalityDropdown.click()
            await this.Nation.click()
        }

        async selectMaritalStatus(){
            // await this.MaritalStatusDropdown.scrollIntoViewIfNeeded()
            await this.MaritalStatusDropdown.click()
            await this.MaritalStatus.click()
        }

        async enterdateofbirth(){
            // await this.DateofBirthicon.scrollIntoViewIfNeeded()
            await this.DateofBirthicon.click()
            // await this.DateofBirthyearicon.scrollIntoViewIfNeeded()
            await this.DateofBirthyearicon.click()
            // await this.DateofBirthyear.scrollIntoViewIfNeeded()
            await this.DateofBirthyear.click()
            // await this.DateofBirthmonthicon.scrollIntoViewIfNeeded()
            await this.DateofBirthmonthicon.click()
            // await this.DateofBirthmonth.scrollIntoViewIfNeeded()
            await this.DateofBirthmonth.click()
            // await this.DateofBirthdate.scrollIntoViewIfNeeded()
            await this.DateofBirthdate.click()
      
        }



        async selectGender(){
            // await this.radioGenderMale.scrollIntoViewIfNeeded()
            await this.radioGenderMale.click()
        }

        async clicksavebutton(){
            // await this.btnSavePersonal.scrollIntoViewIfNeeded()
            await this.btnSavePersonal.click()
        }
 
    }

module.exports = { InfoAction };
