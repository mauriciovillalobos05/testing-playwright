import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('hacer mi tarea de testing');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('hacer un modulo del curso de linux');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await expect(page.locator('body')).toContainText('hacer un modulo del curso de linux');
  await page.getByRole('listitem').filter({ hasText: 'hacer un modulo del curso de' }).getByLabel('Toggle Todo').check();
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.locator('body')).not.toContainText('hacer mi tarea de testing');
  await expect(page.locator('body')).toContainText('hacer un modulo del curso de linux');
});