import {test} from "@playwright/test"

test("login",async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    //comments

    //Team member 2


    //adding comments
    



    //branch1

})

 

