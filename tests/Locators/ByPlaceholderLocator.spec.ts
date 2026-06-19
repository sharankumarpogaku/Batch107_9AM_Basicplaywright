import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Examples/PlaceHolderPro.html');
    await page.waitForTimeout(3000);
    const uname = page.getByPlaceholder("Username");
    await uname.fill("Sharan");
    await page.waitForTimeout(1000);
    const pass = page.getByPlaceholder("Password");
    await pass.fill("kumar");
      await page.waitForTimeout(1000);
    const email =page.getByPlaceholder("Email address");
    await email.fill("sharankumar.pogaku@gmail.com");
      await page.waitForTimeout(1000);
    const text = page.getByPlaceholder("Enter your comments");
    await text.fill("This is placeholder locator");
      await page.waitForTimeout(1000);
})