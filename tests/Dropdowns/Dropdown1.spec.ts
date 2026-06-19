import {test, expect} from '@playwright/test';
test("Test case on absolute xpath",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
  const login_btn = page.locator("//input[@type='Submit']")
  await login_btn.click();
  await page.waitForTimeout(2000);
  const iframe = page.frameLocator("//iframe[@id='rightMenu']")
  const DD = iframe.locator("//select[@id='loc_code']");
   await expect(iframe.locator("//select[@id='loc_code']")).toBeVisible(); 
    console.log("Number of elements in dropdown:"+await DD.count());
   await page.waitForTimeout(3000);
      
})