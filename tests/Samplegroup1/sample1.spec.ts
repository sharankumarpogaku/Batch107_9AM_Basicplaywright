import {test, expect} from '@playwright/test';

test("Group1 -- Test1",async() =>
{
    console.log("This is my first Playwright testcase");
})
test.fail("Group1 -- Test2",async() =>
{
   
   //console.log("This is my first Playwright testcase");
    expect(12).toBe(17)
})
test("Group1 -- Test3",async() =>
{
    console.log("This is my first Playwright testcase");
})
test.fixme("Group1 -- Test4",async() =>
{
    console.log("This is my first Playwright testcase");
})
test("Group1 -- Test5",async() =>
{
    console.log("This is my first Playwright testcase");
})
test("Group1 -- Test6",async() =>
{
    console.log("This is my first Playwright testcase");
})
test("Group1 -- Test7",async() =>
{
    console.log("This is my first Playwright testcase");
})
test("Group1 -- Test8",async() =>
{
    console.log("This is my first Playwright testcase");
})