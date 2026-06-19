import {test, expect} from '@playwright/test';
test("Test case on absolute xpath",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  const  usename = page.locator("xpath =/html/body/form/table/tbody/tr/td[2]/table/tbody/tr/td[2]/table/tbody/tr[2]/td[2]/input");
  await usename.fill("sharan");
  const  pass = page.locator("xpath = /html/body/form/table/tbody/tr/td[2]/table/tbody/tr/td[2]/table/tbody/tr[3]/td[2]/input");
  await pass.fill("kumar");
  const login_btn = page.getByRole("button" ,{name :"Login"});
  await login_btn.click();
  await page.waitForTimeout(3000);
      
})