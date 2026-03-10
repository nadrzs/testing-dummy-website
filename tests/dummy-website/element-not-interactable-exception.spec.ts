import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-exceptions/',
    row2: 'Burger'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('button', { name: 'Add' }).click();
  await page.waitForTimeout(5000);
  await expect(page.getByText('Row 2 was added')).toBeVisible();
  
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill(testData.row2);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Row 2 was saved')).toBeVisible();
});