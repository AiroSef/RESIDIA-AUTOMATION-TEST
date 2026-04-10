import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { waitForAppReady } from '@utils/helpers';
test.describe('smoke:auth', () => {
    test.beforeEach(async ({ page }) => {
        await waitForAppReady(page);
    });
    const emailInput: string = 'login-email-input';
    test('should not login with invalid email format', { tag: '@smoke' }, async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.login('invalid-email', 'password123');

        // HTML5 validation prevents submission
        const isValid = await page
            .getByTestId(emailInput)
            .evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid).toBe(false);
    })
    test('should not login with empty fields', { tag: '@smoke' }, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('', '');

        // HTML5 validation prevents submission
        const isValid = await page
            .getByTestId(emailInput)
            .evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid).toBe(false);
    })
    //basic injection test
    test('should handle script injection safely', { tag: '@smoke' }, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('<script>alert("xss")</script>', '<script>alert("xss")</script>');
        // HTML5 validation prevents submission
        const isValid = await page
            .getByTestId(emailInput)
            .evaluate((el: HTMLInputElement) => el.checkValidity());
        expect(isValid).toBe(false);
    })
});