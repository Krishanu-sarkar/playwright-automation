import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await test.step("Navigate to url", async () => {
    await page.goto('https://github.com/');
    await page.getByRole('link', { name: 'Sign in'}).click();
  await test.step("Enter Credentials", async () => {
    await page.getByRole('textbox', { name: 'Username or email address' }).click();
    await page.getByRole('textbox', { name: 'Username or email address' }).fill('krishau');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('qwejhbwfjhwrfj');
  });

  await test.step("Enter on Sign In", async () => {
    await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  });

  await test.step("Validate text", async () => {
    await expect(page.getByRole('alert')).toContainText('Incorrect username or password.');
  });

});
});
