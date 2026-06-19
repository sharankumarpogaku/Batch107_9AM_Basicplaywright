import {test, expect} from '@playwright/test';
test("Scroll down Dropdown",async({page})=>
{
    await page.goto('https://www.amazon.in/');
 
  await page.waitForTimeout(1000);
  const scroll = page.locator("//a[.='Sell under Amazon Accelerator']");
  await page.mouse.wheel(56,4412);
  await page.waitForTimeout(3000);
  await scroll.click();

})