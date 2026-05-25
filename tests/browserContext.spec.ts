import { test, expect } from '@playwright/test';
import { firefox } from 'playwright';

test.describe('new context', () => {
    test('should create a new browser with a clean context', async () => {
            const browser = await firefox.launch();
            console.log(browser.contexts().length);
            const page = await browser.newPage();
            console.log(browser.contexts().length);
            await page.goto('https://playwright.dev/');
            await browser.close();
        }
    )
    test('should open multiple pages', async ({}) => {
        const browser = await firefox.launch();
        console.log('browser context', browser.contexts().length);
        const page1 = await browser.newPage();
        await page1.goto('https://playwright.dev/');
        await page1.screenshot({
            path: './tests/playwright-home.png',
            fullPage: true
        });
        const page2 = await browser.newPage();
        await page2.goto('https://playwright.dev/docs/intro');
        await page2.screenshot({
            path: './tests/playwright-docs.png',
            fullPage: true
        });
        console.log(
            'browser context',
            browser.contexts().length,
        );
        await browser.close();
    })
})

test.describe('pages methods', () => {
    test('should open multiple pages github and playwright', async ({}) => {
        const browser = await firefox.launch();
        console.log('browser context', browser.contexts().length);
        const page1 = await browser.newPage();
        await page1.goto('https://github.com/');
        await page1.goto('https://playwright.dev/');
        console.log(
            'browser context',
            browser.contexts().length,
        );
        await page1.screenshot({
            path: './tests/playwright-same-page.png',
        });
        await page1.goBack();
        await page1.screenshot({
            path: './tests/github-same-page.png',
        });
        await browser.close();
    })
})