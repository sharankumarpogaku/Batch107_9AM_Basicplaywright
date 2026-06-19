import {test, expect} from '@playwright/test';
test("Test case on windowhandle1",async({page})=>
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
  await page.locator("li#help").hover();
  await page.waitForTimeout(2000);
  await page.locator("//span[text()='Help Contents']").click();
  await page.waitForTimeout(6000);
  console.log("get title of the parent  window :" +await page.title());
  await page.waitForTimeout(5000);
  console.log("get title of the child window :" +await page.title());

  

})