import {test, expect ,chromium} from '@playwright/test';
test("Test case on Windowhandle3",async({browser})=>
{
  const BE = await chromium.launch();
  const BContext = await BE.newContext();
  const Ppage  = await BContext.newPage();
    await Ppage.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await Ppage.waitForTimeout(3000);
  const  usename = Ppage.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  const  pass = Ppage.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
  const login_btn = Ppage.locator("//input[@type='Submit']")
  await login_btn.click();
  await Ppage.waitForTimeout(2000);
  await Ppage.locator("li#help").hover();
  await Ppage.waitForTimeout(2000);
   const [childpage] = await Promise.all
  
    (
      [
        BContext.waitForEvent("page"),
        await Ppage.locator("//span[text()='Help Contents']").click()
      ]
    
  
    )
    await childpage.waitForTimeout(6000);
    console.log("child page Title is:"+await childpage.title());
    await childpage.waitForTimeout(2000);
    await Ppage.bringToFront();
    await Ppage.waitForTimeout(2000);
    await childpage.bringToFront();
    await childpage.waitForTimeout(2000);
    await Ppage.bringToFront();
    await Ppage.waitForTimeout(2000);
    

})