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
 console.log(data[1][0]);
  
})
