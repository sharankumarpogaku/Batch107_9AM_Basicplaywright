import {test, expect,ChromiumBrowser} from '@playwright/test';
test("ID value constant selector Locator",async({page})=>
{
   await page.goto('https://www.google.com/');
 
  await page.waitForTimeout(3000);
  const htitle = await page.title();
  await expect(page).toHaveTitle(/Goo/);
  console.log("Home page title:" +htitle);
  const search = page.locator("textarea#APjFqb");
    await search.fill("Playwright dev");
    await page.waitForTimeout(1000);
   
    
    
})