import{test, expect} from '@playwright/test'
import jread from 'js';



 test("Read data from Json", async({page})=>
{
 console.log("Reading data from Json");
 const Jread_data = JSON.parse(jread.readFileSync("./Json_data/Login_details.json"))
 const row_count = Jread_data.length;
 
 for(let i =1; i<row_count;i++)
 {
   await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
  await page.waitForTimeout(3000);
  await page.screenshot({path:"./Screenhots/first.jpg"});
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill(Jread_data.usename);
  const  pass = page.locator("//inputj[@name='txtPassword']");
  await pass.fill(Jread_data.pass);
  await page.waitForTimeout(2000);
  await page.locator("//table[@cellpadding ='3']").screenshot({path:"./Screenhots/table1.jpg"});
  const login_btn = page.locator("//input[@type='Submit']");
  await login_btn.screenshot({path:"./Screenhots/submitbtn2.jpg"});
  await login_btn.click();
   await page.waitForTimeout(3000);
 }

  
})
