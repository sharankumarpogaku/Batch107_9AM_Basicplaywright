import {test, expect} from '@playwright/test';
test("Test case for Alert assert Cancel",async({page})=>
{
     await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Model Popup.html');
     const model_btn = page.locator("//button[@id='Modal']");
     await model_btn.click();
      await page.waitForTimeout(3000);
     const c = page.locator("span.close");
     await c.click();
     await page.waitForTimeout(3000);
})