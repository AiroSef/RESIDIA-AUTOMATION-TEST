import { Page } from "@playwright/test";
//should wait for the page to load

export class LoginPage {
    private page: Page;
    private emailInput: string = 'login-email-input';
    private passwordInput: string = 'login-password-input';
    private submitButton: string = 'login-submit-button';

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(email: string, password: string) {
        await this.page.getByTestId(this.emailInput).fill(email);
        await this.page.getByTestId(this.passwordInput).fill(password);
        await this.page.getByTestId(this.submitButton).click();
    }
}