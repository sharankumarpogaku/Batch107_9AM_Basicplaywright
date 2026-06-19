
import {test, expect} from '@playwright/test';
test.beforeAll("Running Before all the test cases",async()=>
{
    console.log("Hello i am Before all")
}
)
test.beforeEach("Running Before Each the test cases",async()=>
{
    console.log("Hello i am Before Each")
}
)
test.afterEach("Running After Each the test cases",async()=>
{
    console.log("Hello i am After Each")
}
)
test.afterAll("Running  After All the test cases",async()=>
{
    console.log("Hello i am After All")
}
)
test("Test case1",async() => 
    {
        console.log("I am testcase1")
    
})
test("Test case2",async() => 
    {
        console.log("I am testcase2")
    
})
test("Test case3",async() => 
    {
        console.log("I am testcase3")
    
})
test("Test case4",async() => 
    {
        console.log("I am testcase4")
    
})
test("Test case5",async() => 
    {
        console.log("I am testcase5")
    
})