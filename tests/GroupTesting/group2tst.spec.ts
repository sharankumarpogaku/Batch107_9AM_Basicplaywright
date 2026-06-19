import {test, expect} from '@playwright/test';
test.describe("Group1 Test scenrios", async()=>
{
test("Group1 -- Test1",async() =>
{
    console.log("This is my Group1--Test1");
})
test("Group1 -- Test2",async() =>
{
    console.log("This is my Group1--Test2");
})
test("Group1-- Test3",async() =>
{
    console.log("This is my Group1--Test3");
})
})
test.describe("Group2 Test scenrios", async()=>
{
test("Group2 -- Test1",async() =>
{
    console.log("This is my Group2--Test1");
})
test("Group2 -- Test2",async() =>
{
    console.log("This is my Group2--Test2");
})
})
test.describe("Group3 Test scenrios", async()=>
{
test("Group3 -- Test1",async() =>
{
    console.log("This is my Group3--Test1");
})
test("Group3-- Test2",async() =>
{
    console.log("This is my Group3--Test2");
})
test("Group3 -- Test3",async() =>
{
    console.log("This is my Group3--Test3");
})
})