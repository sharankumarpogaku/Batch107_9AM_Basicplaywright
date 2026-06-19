import {test, expect} from '@playwright/test';
test("Test case for Checkbox Assignment",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Country Check box.html');
 
  await page.waitForTimeout(1000);
  const checkbox1 = page.locator("//input[@type='checkbox']");
  const check_count = await checkbox1.count();
  for(let i = 0; i< check_count; i++)
  {
    await checkbox1.nth(i).check();
  }
 
  console.log("Total number of countries :"+check_count);
  await page.waitForTimeout(2000);

})