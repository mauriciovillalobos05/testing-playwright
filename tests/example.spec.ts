import { test, expect } from '@playwright/test';
import { firefox } from 'playwright';

test.describe("example describe block", () => {
  test('first', async ({ page }) => {
    await page.goto('https://www.github.com/');
    await expect(page).toHaveTitle(/GitHub/);
  })

})

test.describe('search for playwright', () => {
    test('should find playwright', async ({page}) => {
            await page.goto('https://google.com')
            await page.getByRole('combobox', {name: 'Buscar'}).fill('playwright')
            // await page.getByRole('button', {name: 'Buscar con Google'}).click()
            await page.keyboard.press('Enter');
            await expect(page.getByRole('link', {name : 'Playwright: Fast and reliable end-to-end testing for modern web apps'}))
            expect(page).toHaveTitle(/Playwright/
            )
        }
    )
})

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test.describe('github error', () => {
    test('should get an error in github', async ({page}) => {
            await page.goto('https://github.com')
            await page.getByRole('link', { name: 'Sign in' }).click();
            await expect(page).toHaveURL('https://github.com/login');
            await page.getByRole('textbox', { name: 'Username or email address' }).fill('playwright')
            await page.getByRole('textbox', { name: 'Password' }).fill('CrisianoRonaldo7')
            await page.getByRole('button', { name: 'Sign in' }).click();
            await expect(
              page.locator('div').filter({ hasText: 'Incorrect username or' }).nth(5)
            ).toBeVisible();
        }
    )
})