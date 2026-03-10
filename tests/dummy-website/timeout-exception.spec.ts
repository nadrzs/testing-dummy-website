import { test, expect } from '@playwright/test';

const testData = {
    url: 'https://practicetestautomation.com/practice-test-exceptions/'
}

test('test', async ({ page }) => {
  await page.goto(testData.url);

  await page.getByRole('button', { name: 'Add' }).click();
  await page.waitForTimeout(3000);
  await expect(page.getByText('Row 2 was added')).toBeVisible();
});