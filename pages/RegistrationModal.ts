import { Page, Locator, expect } from '@playwright/test';

export class RegistrationModal {
    readonly page: Page;
    readonly nameInput: Locator;
    readonly lastNameInput: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly repeatPasswordInput: Locator;
    readonly registerButton: Locator;
    readonly nameError: Locator;
    readonly lastNameError: Locator;
    readonly emailError: Locator;
    readonly passwordError: Locator;
    readonly repeatPasswordError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.locator('#signupName');
        this.lastNameInput = page.locator('#signupLastName');
        this.emailInput = page.locator('#signupEmail');
        this.passwordInput = page.locator('#signupPassword');
        this.repeatPasswordInput = page.locator('#signupRepeatPassword');
        this.registerButton = page.getByRole('button', { name: 'Register' });

        this.nameError = page.locator('#signupName + .invalid-feedback');
        this.lastNameError = page.locator('#signupLastName + .invalid-feedback');
        this.emailError = page.locator('#signupEmail + .invalid-feedback');
        this.passwordError = page.locator('#signupPassword + .invalid-feedback');
        this.repeatPasswordError = page.locator('#signupRepeatPassword + .invalid-feedback');
    }

    async open() {
        await this.page.goto('https://guest:welcome2qauto@qauto.forstudy.space/');
        await this.page.getByRole('button', { name: 'Sign up' }).click();
    }

    async fillForm(data: { name?: string; lastName?: string; email?: string; password?: string; repeatPassword?: string }) {
        if (data.name !== undefined) await this.nameInput.fill(data.name);
        if (data.lastName !== undefined) await this.lastNameInput.fill(data.lastName);
        if (data.email !== undefined) await this.emailInput.fill(data.email);
        if (data.password !== undefined) await this.passwordInput.fill(data.password);
        if (data.repeatPassword !== undefined) await this.repeatPasswordInput.fill(data.repeatPassword);
    }
}