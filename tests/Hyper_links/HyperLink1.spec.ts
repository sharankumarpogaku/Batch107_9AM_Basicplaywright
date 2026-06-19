import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Hyper links.html');
 
  await page.waitForTimeout(1000);
  const Hyper_link = page.locator('a');
  const hyper_count = await Hyper_link.count();
  for(let i =0; i<hyper_count;i++)
  {
    await Hyper_link.nth(i).click();
    await page.goBack();
  }
  console.log("Total number of hyperlinks:" +hyper_count);
  await page.waitForTimeout(2000);

})