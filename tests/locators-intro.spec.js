
import{test} from "@playwright/test";

test("Simple google test",async({page})=>{
    await page.goto("https://www.google.com")
    await page.waitForTimeout(3000);
    let searchBox = await page.locator("//textarea[@class ='gLFyf']");
      await searchBox.fill("CYDEO");
      await searchBox.press("Enter");
      await page.waitForTimeout(3000);

    let actualTitle = await page.title();
    console.log(actualTitle);


});