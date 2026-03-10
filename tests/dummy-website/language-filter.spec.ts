import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-table/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('radio', { name: 'Java' }).check();

  await expect(page.getByRole('cell', { name: 'Java' }).first()).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Java' }).nth(2)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Java' }).nth(3)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Java' }).nth(4)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Java' }).nth(5)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Java', exact: true }).nth(5)).toBeVisible();
});