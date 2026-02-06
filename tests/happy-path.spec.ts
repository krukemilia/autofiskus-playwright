import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://autofiskus.pl/');
  await page.getByRole('button', { name: 'Akceptuj wszystkie' }).click();
  await page.getByRole('link', { name: 'Zaloguj się' }).click();
  await page.getByRole('textbox', { name: 'Adres Email' }).click();
  await page.getByRole('textbox', { name: 'Adres Email' }).click();
  await page.getByRole('textbox', { name: 'Adres Email' }).fill('krukemilia+test1dlugiadresemail@icloud.com');
  await page.getByRole('textbox', { name: 'Hasło' }).click();
  await page.getByRole('textbox', { name: 'Hasło' }).click();
  await page.getByRole('textbox', { name: 'Hasło' }).fill('fahbeb-giwxa7-jifBud');
  await page.getByRole('button', { name: 'Zaloguj się' }).click();
  await page.getByRole('link', { name: 'Przeglądaj licytacje' }).first().click();
  await page.getByRole('img', { name: 'Opel Zafira - 2007' }).click();
  await page.getByRole('link', { name: 'Zobacz szczegóły' }).click();
  await page.getByRole('button', { name: 'K', exact: true }).click();
  await page.getByRole('link', { name: 'Moje konto' }).click();
  await page.getByRole('button', { name: 'Wyloguj' }).click();
  await expect(page).toHaveURL(/logowanie/);
});