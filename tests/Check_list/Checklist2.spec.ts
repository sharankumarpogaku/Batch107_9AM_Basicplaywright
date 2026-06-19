import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///c:/Users/Sharan Pogaku/Desktop/Selenium Elements/Country Name.Htm');
 
  await page.waitForTimeout(1000);
  const  options = page.locator("option");
   await options.nth(1).click();
  await page.keyboard.press('Control')
  await options.nth(7).click();
    await page.keyboard.press('Control')
  await options.nth(9).click();
  await page.waitForTimeout(1000);
 
  
  
 
})