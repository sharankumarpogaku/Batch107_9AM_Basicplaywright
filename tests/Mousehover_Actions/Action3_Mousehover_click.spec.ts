import {test, expect} from '@playwright/test';
test("Mouse hover Dropdown",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
  const login_btn = page.locator("//input[@type='Submit']")
  await login_btn.click();
  await page.waitForTimeout(2000);
  const ti = page.locator("//li[@id='time']");
  await ti.hover();
  await page.waitForTimeout(2000);

})