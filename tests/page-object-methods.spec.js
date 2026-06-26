
import{test} from "@playwright/test";
test("GEtting the title of the page",async({page})=>{
    await page.goto("https://the-internet-5chk.onrender.com");
    await page.waitForTimeout(3000);

   let actualTitle = page.title();
   console.log(actualTitle);

});


test("Getting the current Url of the page",async({page})=>{
    await page.goto("https://the-internet-5chk.onrender.com");
    let actualUrl = page.url();
    console.log(actualUrl);

});
test("Set the window Size",async({page})=>{
    await page.goto("https://the-internet-5chk.onrender.com");
   // await page.viewportSize({width:1250, height:1000});
   // await page.waitForTimeout(3000);
});