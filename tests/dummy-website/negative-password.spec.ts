import { test, expect } from '@playwright/test';
import { url } from 'node:inspector';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-login/',
    username: 'student',
    password: 'incorrectPassword'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);
  
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill(testData.username);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(testData.password);
  await page.getByRole('button', { name: 'Submit' }).click();

  await expect(page.locator('#error')).toBeVisible();
});