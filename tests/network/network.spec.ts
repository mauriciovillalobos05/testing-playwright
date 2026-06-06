import {test, expect, type Page} from "@playwright/test";

interface IFruit {
    name: 'Strawberry' | 'Banana' | 'Pitaya'; //string;
    id: number;
}

test.describe("netwrok describe block", () => {
    test("mock a fruit and dont call endpoint", async ({page}) => {
        //Mock api call before navigation
        await page.route("*/**/api-mocking/api/v1/fruits", async (route) => {
            //Mock response with a JSON object
            const json: IFruit[] = [{
                name: "Strawberry", id: 21}, 
                {name: "Banana", id: 22}
            ];
            //fulfill the route with the mocked JSON data
            await route.fulfill({ json })
        });
        await page.goto("https://demo.playwright.dev/api-mocking");
        //rest of code
        await expect(page.getByRole('heading', {name: "Render a List of Fruits"})).toBeVisible();
    });
    test("gets the json from api and adds a new fruit", async ({page}) => {
        await page.route("*/**/api-mocking/api/v1/fruits", async (route) => {
            //fetch the original response
            const response = await route.fetch();
            //parse json response
            const json: IFruit[] = await response.json();
            json.push({ name: "Pitaya", id: 23});
            // fulfill using original response while patching the response body with the given json object
            await route.fulfill({ response, json})
        });
        await page.goto("https://demo.playwright.dev/api-mocking");
    })
});