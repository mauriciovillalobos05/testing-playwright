import { test, expect } from '@playwright/test';

test.describe('Manipulating time', () => {
    test('set fixed time', async ({page}) => {
        await page.clock.setFixedTime(new Date("2025-02-30T10:00:00"));
        await page.goto("https://demo.playwright.dev/clock");
        const checkClock = page.getByTestId("clock");
        await expect(checkClock).toHaveText('10:00:00')
    });

    test('manually advance time', async ({page}) => {
        await page.clock.install({ time: new Date('2024-02-02T08:00:00') });
        await page.goto("https://demo.playwright.dev/clock");
        await page.clock.pauseAt(new Date('2024-02-02T10:00:00'));
        const checkClock = page.getByTestId("clock");
        await expect(checkClock).toHaveText('2/2/2024, 10:00:00 AM');

        await page.clock.fastForward('30:00');
        await expect(checkClock).toHaveText('2/2/2024, 10:30:00 AM');
    });

    test("test inactivity", async ({page}) => {
        await page.clock.install();
        await page.goto("https://demo.playwright.dev/clock");
        const flashOffer = page.getByText("Flash offer");
        await expect(flashOffer).toBeVisible();
        await page.clock.fastForward('05:00');
        await expect(flashOffer).not.toBeVisible();        
    })
})