import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Examples/ByTextFile.html');
    await page.waitForTimeout(3000);
    const Googletext = page.getByText("MyGoogle");
    await Googletext.click();
     await page.waitForTimeout(1000);
     await page.goBack();
      await page.waitForTimeout(1000);
      const mask = page.getByText("Go to TheMask");
      await mask.click();
      await page.waitForTimeout(1000);
      await page.goBack();
 await page.waitForTimeout(1000);
      await page.goForward();

    
})