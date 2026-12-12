import {test,spec} from '@playwright/test'
import { create } from 'node:domain';

// this is a test case for amazon login
test("amazonLogin", async({page})=>{

    page.goto("https://www.amazon.in/");
    const continueBtn = page.getByRole("button",{name : "Continue shopping"});
    await continueBtn.click();
    const searchBox = page.getByPlaceholder("Search Amazon.in");
    await searchBox.fill('laptop');
    await searchBox.press("Enter");
});
test("amazonLogin1", async({page})=>{

    page.goto("https://www.amazon.in/");
    const continueBtn = page.getByRole("button",{name : "Continue shopping"});
    await continueBtn.click();
    const searchBox = page.getByPlaceholder("Search Amazon.in");
    await searchBox.fill('laptop');
    await searchBox.press("Enter");
});
test("amazonLogin2", async({page})=>{

    page.goto("https://www.amazon.in/");
    const continueBtn = page.getByRole("button",{name : "Continue shopping"});
    await continueBtn.click();
    const searchBox = page.getByPlaceholder("Search Amazon.in");
    await searchBox.fill('laptop');
    await searchBox.press("Enter");
});
test("amazonLogin3", async({page})=>{

    page.goto("https://www.amazon.in/");
    const continueBtn = page.getByRole("button",{name : "Continue shopping"});
    await continueBtn.click();
    const searchBox = page.getByPlaceholder("Search Amazon.in");
    await searchBox.fill('laptop');
    await searchBox.press("Enter");
});