import test, { expect } from "@playwright/test";
test.describe("Handling http requests and fallbacks", ()=> {
    test('handle GET and POST requests', async ({page})=>{        
        await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
        await page.goto('https://playwright.dev/');
    });
});