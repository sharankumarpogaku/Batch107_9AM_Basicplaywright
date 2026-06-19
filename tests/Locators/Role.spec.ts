import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("//input[@type='text']");
  await usename.fill("sharan");
  const  pass = page.locator("//input[@type='password']");
  await pass.fill("kumar");
  const login_btn = page.getByRole("button" ,{name :"Login"});
  await login_btn.click();
  await page.waitForTimeout(3000);
      
})