import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-table/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('radio', { name: 'Python' }).check();
  await page.getByRole('checkbox', { name: 'Intermediate' }).uncheck();
  await page.getByRole('checkbox', { name: 'Advanced' }).uncheck();
  await page.getByRole('button', { name: 'Any' }).click();
  await page.getByRole('option', { name: '10,000+' }).click();

  await expect(page.getByRole('cell', { name: 'Python', exact: true })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Beginner' })).toBeVisible();
  await expect(page.getByRole('cell', { name: '10705' })).toBeVisible();
});