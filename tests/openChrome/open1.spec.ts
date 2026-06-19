import {test, expect,chromium} from '@playwright/test';
test("open my browser",async()=>
{
 const bengine = await chromium.launch();
 const bcontext =await bengine.newContext();
 const mypage = await bcontext.newPage();
 await mypage.setViewportSize({width : 1080, height : 1050});
  await mypage.goto('https://www.amazon.in/');
  await mypage.waitForTimeout(3000);
  //await mypage.pause();
})


