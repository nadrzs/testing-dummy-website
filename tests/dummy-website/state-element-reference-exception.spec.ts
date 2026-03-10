import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-exceptions/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await expect(page.getByText('Push “Add” button to add')).toBeVisible();

  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Row 2 was added')).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Create list of your favorite' })).toBeVisible();
});