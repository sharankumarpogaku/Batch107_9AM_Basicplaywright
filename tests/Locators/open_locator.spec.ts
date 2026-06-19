import {test, expect,ChromiumBrowser} from '@playwright/test';
test("open my browser",async({page})=>
{
  await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("//input[@type='text']");
  await usename.fill("sharan");
  //await mypage.pause();
})



