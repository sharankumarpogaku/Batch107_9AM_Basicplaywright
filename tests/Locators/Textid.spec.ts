import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Examples/ByTestID.html');
    await page.waitForTimeout(3000);
    const Login_id = page.getByTestId("login-button");
    await Login_id.click();
     await page.waitForTimeout(1000);
     await page.goBack();
      const Id_login = page.getByTestId("username-input");
      await  Id_login.fill("sharan");
      await page.waitForTimeout(1000);
      
})