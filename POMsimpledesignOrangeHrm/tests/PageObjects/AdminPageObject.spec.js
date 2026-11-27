const { BaseClass } = require("../BaseLibrary/BaseClass.spec.js");

class AdminObject extends BaseClass{

 /**
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').Expect} expect
 */
    constructor(page,expect){
        super(page,expect);
        this.adminTab = this.page.locator("//a[@href='/web/index.php/admin/viewAdminModule']");
        this.userManagementMenu = this.page.locator("//span[text()='User Management ']//child::i");
        this.users = this.page.locator("//a[text()='Users']");

        this.username = this.page.locator("//label[text()='Username']//parent::div//following-sibling::div//input");
        this.userrole = this.page.locator("//label[text()='User Role']//parent::div//following-sibling::div//i");
        this.employeename = this.page.locator("//label[text()='Employee Name']//parent::div//following-sibling::div//input");
        this.status = this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i");
        this.searchbutton = this.page.locator("//button[@type='submit']");
        
        this.nametobedeleted=this.page.locator("//div[text()='POOJA']")
        this.clickondelete = this.page.locator("//div[text()='Vihan Shah']//parent::div//following-sibling::div[@class='oxd-table-cell oxd-padding-cell']//i[@class='oxd-icon bi-trash']")
        this.clickonyes = this.page.locator("//button[text()=' Yes, Delete ']")

        this.checkbox1=this.page.locator("//div[text()='rajnikant']/..//preceding-sibling::div//i")
        this.checkbox2=this.page.locator("//div[text()='rajnikant2']/..//preceding-sibling::div//i")
        this.multipledelete=this.page.locator("//button[text()=' Yes, Delete ']")


    }
}
module.exports={AdminObject}