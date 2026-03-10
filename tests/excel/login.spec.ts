import { test, expect } from '@playwright/test';
import { readExcel, LoginData } from '../../utils/excelReader';

const testData: LoginData[] = readExcel('./test-data/loginData.xlsx', 'Sheet1');
console.log(testData);
console.log("testData length:  " + testData.length);

var a = 0;

test.describe('Login Data from Excel', () => {
  for (const data of testData) {
    console.log("loop iteration: " + a++);

    test(`Login test for ${data.username}`, async ({ page }) => {
      console.log(`Starting test for ${data.username}`);
      
      await page.goto('https://practicetestautomation.com/practice-test-login/');

      await page.locator('#username').fill(data.username);
      await page.locator('#password').fill(data.password);
      await page.locator('#submit').click();

      await expect(page.locator('h1')).toContainText('Logged In Successfully');
      console.log(`Finished test for ${data.username}`);
    });
  };
});