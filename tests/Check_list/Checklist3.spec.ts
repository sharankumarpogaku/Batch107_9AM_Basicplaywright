import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///c:/Users/Sharan Pogaku/Desktop/Selenium Elements/Country Name.Htm');
 
  await page.waitForTimeout(1000);
  await page.keyboard.down('Control')
  const  options = page.locator("option");
      await page.waitForTimeout(1000);
   await options.nth(1).click();
    await page.waitForTimeout(1000);
  await options.nth(7).click();
      await page.waitForTimeout(1000);
  await options.nth(9).click();
  await page.waitForTimeout(1000);
 
  
  
 
})