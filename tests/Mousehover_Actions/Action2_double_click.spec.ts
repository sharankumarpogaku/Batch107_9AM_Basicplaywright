import {test, expect} from '@playwright/test';
test("Action Double click",async({page})=> 
{
    await page.goto('file:///C:/Users/Sharan%20Pogaku/Desktop/Selenium%20Elements/Doubleclick.html');
 
  await page.waitForTimeout(1000);
  const L = page.locator("//p[2]");
  await L.dblclick();
   await page.waitForTimeout(3000);

})