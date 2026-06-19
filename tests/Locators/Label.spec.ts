import {test, expect} from '@playwright/test';
test("Placeholder Locator",async({page})=>
{
    await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Examples/ByLabel.html');
    await page.waitForTimeout(3000);
    const unameL = page.getByLabel("Username");
    await unameL.fill("Sharan");
    
})