import {test, expect} from '@playwright/test';
test("contains Adv xpath",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("//input[contains(@name ,'tUse')]");
  await usename.fill("sharan");
  const  pass = page.locator("//input[contains(@name ,'txtP')]");
  await pass.fill("kumar");
  const login_btn = page.locator("//input[contains(@type ,'bmit')]");
  await login_btn.click();
  await page.waitForTimeout(3000);
      
})