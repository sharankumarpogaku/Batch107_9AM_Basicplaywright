import {test, expect} from '@playwright/test';
test("Test case for Alert assert ok",async({page})=>
{
     await page.goto('file:///C:/Users/Sharan Pogaku/Desktop/Selenium Elements/Alert Message.html');
 page.on("dialog",async(k)=>
 {
   
    //console.log(k.type());
    expect(k.type()).toContain("alert");
    console.log(k.message());
    await page.waitForTimeout(300);
    await k.accept();  //click on ok
 })
await page.waitForTimeout(3000);
const L = page.locator("//button[text()='Click Here']");
  await L.click();

})