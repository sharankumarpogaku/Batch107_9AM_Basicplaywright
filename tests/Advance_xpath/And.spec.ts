import {test, expect,ChromiumBrowser} from '@playwright/test';
test("And operator Locator",async({page})=>
{
   await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const uname = page.locator("//input[@name='txtUserName' and @tabindex ='1']")
    await uname.fill("Sharan");
    await page.waitForTimeout(1000);
    const pass = page.locator("//input[@name='txtPassword' and @tabindex ='2']")
    await pass.fill("kumar");
      await page.waitForTimeout(1000);
      const submit_btn = page.locator("//input[@name='Submit' and @tabindex ='3']")
    await  submit_btn.click();
    await page.waitForTimeout(3000);
    
})