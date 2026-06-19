import{test, expect} from '@playwright/test'
import myExcel from 'xlsx'
function Read_Data(filepath: string, sname : string): any
 {
    const wb = myExcel.readFile(filepath);
    const ws = wb.Sheets[sname];
    const mydata = myExcel.utils.sheet_to_json(ws,{header :1});// considering first row as header
    return mydata;
 }
 test("Read data from Excelsheet", async({page})=>
{
 console.log("Reading data from excel");
 const data = Read_Data("./Excel_data/Details.xlsx","Sheet1");
 const row_count = data.length;
 await page.goto('http://127.0.0.1/orangehrm-2.5.0.2/login.php');
 for(let i =1; i<row_count;i++)
 {
  await page.waitForTimeout(3000);
  await page.screenshot({path:"./Screenhots/first.jpg"});
  const  usename = page.locator("//input[@name='txtUserName']");
  await usename.fill(data[i][0]);
  const  pass = page.locator("//input[@name='txtPassword']");
  await pass.fill(data[i][1]);
  //console.log(await pass.textContent());
  //console.log(pass);
  await page.waitForTimeout(2000);
  await page.locator("//table[@cellpadding ='3']").screenshot({path:"./Screenhots/table1.jpg"});
  const login_btn = page.locator("//input[@type='Submit']");
  await login_btn.screenshot({path:"./Screenhots/submitbtn2.jpg"});
  await login_btn.click();
 }

  
})
