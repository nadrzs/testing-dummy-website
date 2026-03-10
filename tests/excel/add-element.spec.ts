import { test, expect } from '@playwright/test';
import { readExcel } from '../../utils/excelReader';

interface AddData {
  id: string;
  name: string;
}

const testData: AddData[] = readExcel<AddData>('./test-data/addData.xlsx', 'Sheet1');

// fall back in case the sheet is empty
const defaultUrl = 'https://practicetestautomation.com/practice-test-exceptions/';
const defaultName = 'Sandwich';

if (testData.length === 0) {
  testData.push({ id: 'default', name: defaultName });
}

// only run a single test using the first row of data
const data = testData[0];

test('add and save row from excel', async ({ page }) => {
  await page.goto(defaultUrl);

  await page.getByRole('button', { name: 'Add' }).click();
  await page.waitForTimeout(5000);
  await expect(page.getByText('Row 2 was added')).toBeVisible();
  
  await page.getByRole('textbox').nth(1).fill(data.name);
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Row 2 was saved')).toBeVisible();
});