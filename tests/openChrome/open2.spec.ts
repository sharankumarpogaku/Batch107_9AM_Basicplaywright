import {test, expect} from '@playwright/test';
test("open my browser",async({page})=>
{
  await page.goto('https://www.amazon.in/');
 
  await page.waitForTimeout(3000);
  //await mypage.pause();
})


