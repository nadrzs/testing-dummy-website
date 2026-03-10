import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-exceptions/',
    editText: 'Sandwich'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('button', { name: 'Edit' }).click();
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill(testData.editText);
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByText('Row 1 was saved')).toBeVisible();
});