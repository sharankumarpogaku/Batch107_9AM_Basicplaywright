import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Frames.html');
 
  await page.waitForTimeout(1000);
  const f = page.locator('frame');
  const frame_count = await f.count();
  console.log("Total number of hyperlinks:" +frame_count);
  await page.waitForTimeout(2000);

})