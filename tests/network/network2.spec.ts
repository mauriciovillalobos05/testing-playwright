import test from "@playwright/test";
test.describe("Handling http requests and fallbacks", ()=> {
    test('handle GET and POST requests', async ({page})=>{
        await page.route("https://api.example.com/secure-data", async (route) => {
            if(route.request().method()==='GET'){
                //Mock a GET request response
                route.fulfill({
                    status: 200,
                    contentType: 'application/json',
                    body: JSON.stringify({message: "Mocked GET response"})
                })
            } else {
                route.fallback(); //let other methods go to the next handler
            }
        });
        await page.route('https://api.example.com/data', async (route)=> {
            if (route.request().method() === 'POST'){
                // mock a POST request response
                route.fulfill({
                    status: 201,
                    contentType: 'application/json',
                    body: JSON.stringify({message: "Mocked POST response"})                    
                })
            } else {
                route.fallback();
            }
        });
        //fallback of other requests
        await page.route('**/*', async(route) => {
            route.fallback()
        });
    });
});