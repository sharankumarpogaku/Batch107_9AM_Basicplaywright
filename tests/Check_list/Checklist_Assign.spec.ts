import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action Tab",async({page})=>
{
    await page.goto('file:///c:/Users/Sharan Pogaku/Desktop/Selenium Elements/Country Name.Htm');
 
  await page.waitForTimeout(1000);
  const  options = page.locator("//select/option");
  const country_count  =  await options.count();

  for(let i=0; i<country_count;i++)
  {
    await page.keyboard.down('Control')
    await options.nth(i).click();
  }
  console.log("The number of countries in the List is:" +country_count);
  await page.waitForTimeout(3000);
  
  
 
})