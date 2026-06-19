import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Examples/ByTextFileDuplicate.html');
    await page.waitForTimeout(3000);
    const Login_Sbi = page.getByText("Login").nth(0);
    await Login_Sbi.click();
     await page.waitForTimeout(1000);
     await page.goBack();
      await page.waitForTimeout(1000);
      const Login_icici = page.getByText("Login").nth(1);
      await Login_icici.click();
      await page.waitForTimeout(1000);
      await page.goBack();
      const Login_HDFC = page.getByText("Go to HDFC");
      await Login_HDFC.click();
 await page.waitForTimeout(1000);
      await page.goBack();

    
})