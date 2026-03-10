import { test, expect } from '@playwright/test';

const testData =  {
    url: 'https://practicetestautomation.com/practice-test-login/',
    username: 'student',
    password: 'Password123'
}

test('test', async ({ page }) => {
    await page.goto(testData.url);

    await page.getByRole('textbox', { name: 'Username' }).click();
    await page.getByRole('textbox', { name: 'Username' }).fill(testData.username);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(testData.password);
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
    await expect(page.getByText('Congratulations student. You')).toBeVisible();

    await page.getByRole('link', { name: 'Log out' }).click();
});