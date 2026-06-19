import {test, expect} from '@playwright/test';

test("Group1 -- Test1",{tag:'@Reg'},async() =>
{
    console.log("This is my Group1--Test1 - Reg");
})
test("Group1 -- Test2",{tag:'@smk'},async() =>
{
    console.log("This is my Group1--Test2 - smk");
})
test("Group1-- Test3",{tag:'@sys'},async() =>
{
    console.log("This is my Group1--Test3 - sys");
})


test("Group2 -- Test1",{tag:'@smk'},async() =>
{
    console.log("This is my Group2--Test1 - smk");
})
test("Group2 -- Test2",{tag:'@smk'},async() =>
{
    console.log("This is my Group2--Test2 - smk");
})

test("Group3 -- Test1",{tag:'@sys'},async() =>
{
    console.log("This is my Group3--Test1 -sys ");
})
test("Group3-- Test2",{tag:'@smk'},async() =>
{
    console.log("This is my Group3--Test2 -smk");
})
test("Group3 -- Test3",{tag:'@Reg'},async() =>
{
    console.log("This is my Group3--Test3 - Reg");
})
