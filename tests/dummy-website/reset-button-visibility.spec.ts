import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-table/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.locator('label').filter({ hasText: 'Java' }).click();
  await page.getByRole('checkbox', { name: 'Advanced' }).uncheck();

  await page.getByRole('button', { name: 'Reset filters' }).click();

  await expect(page.locator('label').filter({ hasText: 'Any' })).toBeVisible();

  await expect(page.locator('label').filter({ hasText: 'Beginner' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Intermediate' })).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Advanced' })).toBeVisible();

  await expect(page.getByRole('button', { name: 'Any' })).toBeVisible();
});