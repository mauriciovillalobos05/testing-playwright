import test, { expect } from "@playwright/test";

interface ITest {
    name: string;
    expected: string;
}

const MockArray: ITest[] =[
    {
        name : 'Alice', expected: 'Alice'
    },
    {
        name: 'Bob', expected: 'Bob'
    },
    {
        name: 'Charly', expected: 'Charly'
    }
]

MockArray.forEach(element => {
    test(`testing with  ${element.name}`, async ({page}) =>{
        await page.goto(`https://example.com?name=${element.name}`);
        await page.waitForSelector('#name');
        const name = await page.textContent('#name');
        expect(name).toBe(element.expected);
    });
})