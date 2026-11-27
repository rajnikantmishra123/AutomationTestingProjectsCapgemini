const{ AdminObject } = require("../PageObjects/AdminPageObject.spec.js");

class AdminAction extends AdminObject{
 
 /**
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').Expect} expect
 */

    constructor(page,expect){
        super(page,expect);
    }

    async gotoadmintab() {
        await this.adminTab.scrollIntoViewIfNeeded();
        await this.adminTab.click()
    }

    async clickonusermanagement(){
        await this.adminTab.scrollIntoViewIfNeeded()
        await this.adminTab.click()
    }

    async clickonusers(){
        await this.adminTab.scrollIntoViewIfNeeded()
        await this.adminTab.click()
    }

    async enterusername(username){
        await this.username.scrollIntoViewIfNeeded()
        await this.username.fill(username)
    }

    async clickonuserrole(role){
        await this.userrole.scrollIntoViewIfNeeded()
        await this.userrole.click()
        await this.page.getByRole('option', { name: role, exact: true }).click();
    }

    async enteremployeename(employeename){
        await this.employeename.scrollIntoViewIfNeeded()
        await this.employeename.fill(employeename)
    }

    async clickonstatus(status){
        await this.status.scrollIntoViewIfNeeded()
        await this.status.click()
        await this.page.getByRole('option', { name: status, exact: true }).click();
    }

    async clickonsearchbutton(){
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.searchbutton.click()
    }

    async clickondeletebutton(){
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.nametobedeleted.click()
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.clickondelete.click()
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.clickonyes.click()

    }

    async deleteusingcheckbox(){
        await this.checkbox1.click()
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.checkbox2.click()
        await this.searchbutton.scrollIntoViewIfNeeded()
        await this.multipledelete()
        await this.searchbutton.scrollIntoViewIfNeeded()  
    }



}

module.exports={AdminAction}