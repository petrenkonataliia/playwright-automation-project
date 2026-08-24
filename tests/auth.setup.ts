import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.locator('#signinEmail').fill(process.env.TEST_USER_EMAIL || '');
    await page.locator('#signinPassword').fill(process.env.TEST_USER_PASSWORD || '');
    await page.locator('.modal-content').getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/.*panel\/garage/);
    await page.context().storageState({ path: authFile });
});