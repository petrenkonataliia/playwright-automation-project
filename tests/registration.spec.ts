import { test, expect } from '@playwright/test';

test.describe('Registration Form - HW 22.1 Validation Suite', () => {

    test.beforeEach(async ({ page }) => {
        // HTTP Basic Auth передаємо прямо в URL
        await page.goto('https://guest:welcome2qauto@qauto.forstudy.space/');
        await page.getByRole('button', { name: 'Sign up' }).click();
    });

    // 1. POSITIVE SCENARIO
    test('1. Positive: Success registration with valid data', async ({ page }) => {
        await page.locator('#signupName').fill('Amy');
        await page.locator('#signupLastName').fill('Brown');
        await page.locator('#signupEmail').fill(`aqa-user-${Date.now()}@test.com`);
        await page.locator('#signupPassword').fill('Password123');
        await page.locator('#signupRepeatPassword').fill('Password123');
        
        const registerBtn = page.getByRole('button', { name: 'Register' });
        await expect(registerBtn).toBeEnabled();
        await registerBtn.click();
        
        await expect(page).toHaveURL(/.*panel/);
    });

    // 2. Name: Empty
    test('2. Negative: Name field is empty', async ({ page }) => {
        const nameInput = page.locator('#signupName');
        await nameInput.focus();
        await nameInput.blur();
        
        await expect(page.locator('#signupName + .invalid-feedback')).toHaveText('Name required');
    });

    // 3. Name: Too short (< 2 characters)
    test('3. Negative: Name is too short (1 char)', async ({ page }) => {
        await page.locator('#signupName').fill('A');
        await page.locator('#signupName').blur();
        
        await expect(page.locator('#signupName + .invalid-feedback')).toHaveText('Name has to be from 2 to 20 characters long');
    });

    // 4. Last Name: Invalid data
    test('4. Negative: Last Name contains invalid characters', async ({ page }) => {
        await page.locator('#signupLastName').fill('Brown123');
        await page.locator('#signupLastName').blur();
        
        await expect(page.locator('#signupLastName + .invalid-feedback')).toHaveText('Last name is invalid');
    });

    // 5. Last Name: Too long (> 20 characters)
    test('5. Negative: Last Name exceeds length limit (21 chars)', async ({ page }) => {
        await page.locator('#signupLastName').fill('A'.repeat(21));
        await page.locator('#signupLastName').blur();
        
        await expect(page.locator('#signupLastName + .invalid-feedback')).toHaveText('Last name has to be from 2 to 20 characters long');
    });

    // 6. Email: Incorrect format
    test('6. Negative: Email format is invalid', async ({ page }) => {
        await page.locator('#signupEmail').fill('aqa-invalid-email.com');
        await page.locator('#signupEmail').blur();
        
        await expect(page.locator('#signupEmail + .invalid-feedback')).toHaveText('Email is incorrect');
    });

    // 7. Password: Missing capital letter or integer
    test('7. Negative: Password lacks required complexity (no uppercase)', async ({ page }) => {
        await page.locator('#signupPassword').fill('password123');
        await page.locator('#signupPassword').blur();
        
        await expect(page.locator('#signupPassword + .invalid-feedback')).toHaveText(
            'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
    });

    // 8. Password: Too short (< 8 characters)
    test('8. Negative: Password is too short (7 chars)', async ({ page }) => {
        await page.locator('#signupPassword').fill('Pass123');
        await page.locator('#signupPassword').blur();
        
        await expect(page.locator('#signupPassword + .invalid-feedback')).toBeVisible();
    });

    // 9. Re-enter Password: Does not match
    test('9. Negative: Re-enter password does not match', async ({ page }) => {
        await page.locator('#signupPassword').fill('Password123');
        await page.locator('#signupRepeatPassword').fill('Different123');
        await page.locator('#signupRepeatPassword').blur();
        
        await expect(page.locator('#signupRepeatPassword + .invalid-feedback')).toHaveText('Passwords do not match');
    });

    // 10. Button State: Disabled when form is empty
    test('10. Negative: Register button remains disabled for empty fields', async ({ page }) => {
        const registerBtn = page.getByRole('button', { name: 'Register' });
        await expect(registerBtn).toBeDisabled();
    });

});