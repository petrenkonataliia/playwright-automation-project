import { test, expect } from '@playwright/test';
import { RegistrationModal } from '../pages/RegistrationModal';

test.describe('Registration Form - Page Object Model', () => {
    let registrationModal: RegistrationModal;

    test.beforeEach(async ({ page }) => {
        registrationModal = new RegistrationModal(page);
        await registrationModal.open();
    });

    // 1. POSITIVE SCENARIO
    test('1. Positive: Success registration with valid data', async ({ page }) => {
        await registrationModal.fillForm({
            name: 'Amy',
            lastName: 'Soul',
            email: `aqa-user-${Date.now()}@test.com`,
            password: 'Password123',
            repeatPassword: 'Password123'
        });

        await expect(registrationModal.registerButton).toBeEnabled();
        await registrationModal.registerButton.click();
        await expect(page).toHaveURL(/.*panel/);
    });

    // 2. Name: Empty
    test('2. Negative: Name field is empty', async () => {
        await registrationModal.nameInput.focus();
        await registrationModal.nameInput.blur();

        await expect(registrationModal.nameError).toHaveText('Name required');
    });

    // 3. Name: Too short
    test('3. Negative: Name is too short (1 char)', async () => {
        await registrationModal.nameInput.fill('A');
        await registrationModal.nameInput.blur();

        await expect(registrationModal.nameError).toHaveText('Name has to be from 2 to 20 characters long');
    });

    // 4. Last Name: Invalid data
    test('4. Negative: Last Name contains invalid characters', async () => {
        await registrationModal.lastNameInput.fill('Soul123');
        await registrationModal.lastNameInput.blur();

        await expect(registrationModal.lastNameError).toHaveText('Last name is invalid');
    });

    // 5. Last Name: Too long
    test('5. Negative: Last Name exceeds length limit (21 chars)', async () => {
        await registrationModal.lastNameInput.fill('A'.repeat(21));
        await registrationModal.lastNameInput.blur();

        await expect(registrationModal.lastNameError).toHaveText('Last name has to be from 2 to 20 characters long');
    });

    // 6. Email: Incorrect format
    test('6. Negative: Email format is invalid', async () => {
        await registrationModal.emailInput.fill('aqa-invalid-email.com');
        await registrationModal.emailInput.blur();

        await expect(registrationModal.emailError).toHaveText('Email is incorrect');
    });

    // 7. Password: Missing capital letter
    test('7. Negative: Password lacks required complexity (no uppercase)', async () => {
        await registrationModal.passwordInput.fill('password123');
        await registrationModal.passwordInput.blur();

        await expect(registrationModal.passwordError).toHaveText(
            'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
        );
    });

    // 8. Password: Too short
    test('8. Negative: Password is too short (7 chars)', async () => {
        await registrationModal.passwordInput.fill('Pass123');
        await registrationModal.passwordInput.blur();

        await expect(registrationModal.passwordError).toBeVisible();
    });

    // 9. Re-enter Password: Does not match
    test('9. Negative: Re-enter password does not match', async () => {
        await registrationModal.passwordInput.fill('Password123');
        await registrationModal.repeatPasswordInput.fill('Different123');
        await registrationModal.repeatPasswordInput.blur();

        await expect(registrationModal.repeatPasswordError).toHaveText('Passwords do not match');
    });

    // 10. Button State: Disabled when form is empty
    test('10. Negative: Register button remains disabled for empty fields', async () => {
        await expect(registrationModal.registerButton).toBeDisabled();
    });
});