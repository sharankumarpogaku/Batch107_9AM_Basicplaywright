import {test, expect} from '@playwright/test';
test("Test case for Keyboard Action backspace",async({page})=>
{
    await page.goto('https://www.google.com/');
 
  await page.waitForTimeout(1000);
  const  Text_search = page.locator("//textarea[@role='combobox' and @title = 'Search' ]");
  await Text_search.fill("Today Gold rate in hyderabad");
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
  await page.waitForTimeout(2000);
  await page.keyboard.press('Backspace');
await page.waitForTimeout(3000);
 await page.keyboard.press('Control+A');
 await page.waitForTimeout(3000);
 await page.keyboard.press('Control+x');
  await page.waitForTimeout(3000);
   await page.keyboard.press('Control+v');


})