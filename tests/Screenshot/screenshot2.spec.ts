import {test, expect} from '@playwright/test';
test("Test case for perticular screenshot",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  await page.screenshot({path:"./Screenhots/first.jpg"});
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
  await page.waitForTimeout(2000);
  await page.locator("//table[@cellpadding ='3']").screenshot({path:"./Screenhots/table1.jpg"});
  const login_btn = page.locator("//input[@type='Submit']");
  await login_btn.screenshot({path:"./Screenhots/submitbtn2.jpg"});
  await login_btn.click();



})