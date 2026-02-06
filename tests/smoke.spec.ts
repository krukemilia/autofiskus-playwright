import { test, expect } from '@playwright/test';

test('SMOKE: homepage loads', async ({ page }) => {
  await page.goto('https://autofiskus.pl/');
  await expect(page).toHaveTitle(/.+/);
  await page.getByRole('link', { name: 'Przeglądaj licytacje' }).first().click();
});