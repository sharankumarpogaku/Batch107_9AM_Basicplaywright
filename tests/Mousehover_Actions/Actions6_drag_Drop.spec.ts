import {test, expect} from '@playwright/test';
test("Scroll down Dropdown and click ",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan%20Pogaku/Desktop/Selenium%20Elements/Drag%20and%20Drop.html');
 
  await page.waitForTimeout(1000);
  const source = page.locator("//img[@id='drag1']");
  const destination =page.locator("//div[@id='draghere']");
  
  await page.dragAndDrop ("//img[@id='drag1']","//div[@id='draghere']");

  await page.waitForTimeout(1000);

  

})