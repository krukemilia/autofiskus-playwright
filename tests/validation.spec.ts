import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://autofiskus.pl/');
  await page.getByRole('banner').getByRole('link', { name: 'Kontakt' }).click();
  await page.getByRole('button', { name: 'Wyślij wiadomość' }).click();
  const email = page.getByLabel(/email/i);
  await expect(email).toHaveJSProperty('validity.valid', false);
});