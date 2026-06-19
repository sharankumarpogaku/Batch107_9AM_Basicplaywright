import {test, expect} from '@playwright/test';
test("Test case for Screenshot",async({page})=>
{
    await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 
  await page.waitForTimeout(3000);
  await page.screenshot({path:"./Screenhots/first.jpg"});
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill("sharan");
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill("kumar");
   await page.screenshot({path:"./Screenhots/before.jpg"});
  const login_btn = page.locator("//input[@type='Submit']");
  await login_btn.click();
  await page.waitForTimeout(2000);
  const PIM_link = page.locator("//span[text()='PIM']");
  await PIM_link.hover();
  await page.waitForTimeout(2000);
  const Add_emp_link = page.locator("//span[text() = 'Add Employee']");
  await Add_emp_link.click();
  const frame = page.frameLocator("//iframe[@id = 'rightMenu']");
  await frame.locator("input[name ='txtEmpLastName']").fill("sharan");
await frame.locator("//input[@id ='txtEmpFirstName']").fill("kumar");
await frame.locator("input[id ='txtEmpMiddleName']").fill("pogaku");
await frame.locator("input[name ='txtEmpNickName']").fill("cinna");
await page.waitForTimeout(2000);
await page.screenshot({path:"./Screenhots/Before_upload.jpg"});
await frame.locator("//input[@type='file']").setInputFiles("./Emp_photo/TomandJerry.JPG");
await page.waitForTimeout(2000);
await frame.locator("//input[@id='btnEdit']").click();
await page.waitForTimeout(3000);

})