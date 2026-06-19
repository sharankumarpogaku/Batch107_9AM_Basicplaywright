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
 const data = Read_Data("./Excel_data/Multiple_data.xlsx","Sheet1");
 const row_count = data.length;
 
 for(let i =1; i<row_count;i++)
 {
console.log(data[i][0]);
 }

  
})
