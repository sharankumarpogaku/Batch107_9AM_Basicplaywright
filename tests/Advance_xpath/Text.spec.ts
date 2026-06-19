import {test, expect,ChromiumBrowser} from '@playwright/test';
test("Adv Text",async({page})=>
{
  await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  OHRM = page.locator("//a[text()='OrangeHRM']");
  await OHRM.click();
   await page.waitForTimeout(3000);
  //await mypage.pause();
})