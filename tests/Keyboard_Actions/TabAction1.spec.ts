import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(1000);
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  await page.waitForTimeout(2000);
  await page.keyboard.press('Tab');
await page.waitForTimeout(2000);
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
  await page.waitForTimeout(2000);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);

})