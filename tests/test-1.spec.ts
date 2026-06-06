import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dgithub%252Flogin%26oq%3Dgithub%252Flogin%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOTIGCAEQRRg60gEIMzIxOWowajKoAgCwAgE%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DCJMdaryHOtrHkPIP2d6n8QQ&q=EgTIJP0gGImm9tAGIjBn-yVDX3LNQ8ePXyQSPOog0cAkthmTD_EWXWLQJb4E0qsmzjiRwKE8FaQu6biQPLsyAVJaAUM');
  await page.locator('iframe[name="a-9i40o8x33w74"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.locator('iframe[name="c-9i40o8x33w74"]').contentFrame().locator('[id="1"]').click();
  await page.locator('iframe[name="c-9i40o8x33w74"]').contentFrame().locator('[id="0"]').click();
  await page.locator('iframe[name="c-9i40o8x33w74"]').contentFrame().locator('[id="7"]').click();
  await page.locator('iframe[name="c-9i40o8x33w74"]').contentFrame().getByRole('button', { name: 'Verify' }).click();
  await page.getByRole('link', { name: 'Sign in to GitHub GitHub' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).click();
  await page.getByRole('textbox', { name: 'Username or email address' }).fill('wgsainzl');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('maurick');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.locator('div').filter({ hasText: 'Incorrect username or' }).nth(5).click();
  await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
});