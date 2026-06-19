import {test, expect,ChromiumBrowser} from '@playwright/test';
test("End value constant selector Locator",async({page})=>
{
   await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const uname = page.locator("input[name$= 'UserName']")
    await uname.fill("Sharan");
    await page.waitForTimeout(1000);
    const pass = page.locator("input[name^= 'txtP']")
    await pass.fill("kumar");
      await page.waitForTimeout(1000);
      const submit_btn = page.locator("input[name*= 'Subm']")
    await  submit_btn.click();
    await page.waitForTimeout(3000);
    
})