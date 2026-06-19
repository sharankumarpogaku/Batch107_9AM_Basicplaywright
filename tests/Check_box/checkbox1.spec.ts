import {test, expect} from '@playwright/test';
test("Test case for Checkbox",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Country Check box.html');
 
  await page.waitForTimeout(1000);
  const checkbox1 = page.locator("//input[4]");
  await checkbox1.click();
  await page.waitForTimeout(2000);

})