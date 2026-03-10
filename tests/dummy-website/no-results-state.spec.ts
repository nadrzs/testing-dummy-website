import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-table/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('radio', { name: 'Java' }).check();
  await page.getByRole('checkbox', { name: 'Advanced' }).uncheck();
  await page.getByRole('checkbox', { name: 'Intermediate' }).uncheck();
  await page.getByRole('checkbox', { name: 'Beginner' }).uncheck();

  await expect(page.getByText('No matching courses.', { exact: true })).toBeVisible();
});