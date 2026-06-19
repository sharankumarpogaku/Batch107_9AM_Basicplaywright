import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Gender Radio  Button.html');
 
  await page.waitForTimeout(1000);
  const Radio_btn = page.locator("//input[@type = 'radio']");
  const Radio_count = await Radio_btn.count();
  for(let i =1; i<Radio_count;i++)
  {
    await Radio_btn.nth(i).click();
  }
  console.log("Total number of hyperlinks:" +Radio_count);

})