import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-table/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('checkbox', { name: 'Intermediate' }).uncheck();
  await page.getByRole('checkbox', { name: 'Advanced' }).uncheck();

  await expect(page.getByRole('cell', { name: 'Beginner' }).first()).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Beginner' }).nth(1)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Beginner' }).nth(2)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Beginner' }).nth(3)).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Beginner' }).nth(4)).toBeVisible();
});