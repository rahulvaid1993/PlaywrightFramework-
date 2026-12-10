import {test,spec} from '@playwright/test'


test("amazonLogin", async({page})=>{

    page.goto("https://www.amazon.in/");
    const continueBtn = page.getByRole("button",{name : "Continue shopping"});
    await continueBtn.click();
    const searchBox = page.getByPlaceholder("Search Amazon.in");
    await searchBox.fill('laptop');
    await searchBox.press("Enter");
});