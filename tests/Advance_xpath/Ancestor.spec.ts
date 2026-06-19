import {test, expect,ChromiumBrowser} from '@playwright/test';
test("AncestorLocator",async({page})=>
{
   await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const uname = page.locator("//input[@name='txtPassword']//preceding::input[1]")
    await uname.fill("Sharan");
    await page.waitForTimeout(1000);
    const pass = page.locator("//input[@name='txtUserName']//following::input[1]")
    await pass.fill("kumar");
      await page.waitForTimeout(1000);
      const submit_btn = page.locator("//table[@cellpadding='3']//following-sibling::input/following::input[2]")
    await  submit_btn.click();
    await page.waitForTimeout(3000);
    
})