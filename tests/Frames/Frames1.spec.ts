import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Frames.html');
 
  await page.waitForTimeout(1000);
  const f = page.frames()[3];
  const Hyperlink = f.locator('a');
  const hypercount =  await Hyperlink.count();
   console.log("total number of links:" +hypercount);
  for(let i =0; i< hypercount; i++)
  {
await Hyperlink.nth(i).click();
await page.waitForTimeout(5000);
 await page.reload();
 await page.waitForTimeout(5000);

  }
 
  

})