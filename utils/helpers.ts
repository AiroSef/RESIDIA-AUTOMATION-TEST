import { Page, expect } from '@playwright/test';

export async function waitForAppReady(page: Page): Promise<void> {
    // Go to app
    await expect(async () => {
        await page.goto('/');
        const emailInput: string = 'login-email-input';
        //ensure page and ui is hydrated
        await page.waitForLoadState('domcontentloaded');
        await page.waitForLoadState('networkidle');

        await expect(page.getByTestId(emailInput)).toBeVisible();
    }).toPass({ timeout: 60000 });

}

export async function waitForStatusInRange(
    page: Page,
    getStatusFn: () => Promise<string | null>,
    expectedStatus: string,
    timeoutMs: number = 90000
): Promise<void> {
    const ATTEMPT_TIMEOUT = timeoutMs / 2;

    // Ensure page is ready for interaction
    await page.waitForLoadState('load');

    // Wait for the component carrying the status to mount
    await page
        .getByTestId('request-status')
        .waitFor({ state: 'attached', timeout: 20_000 });

    const pollStatus = async (): Promise<boolean> => {
        const startTime = Date.now();
        try {
            // Watch the DOM attribute directly
            await page.waitForFunction(
                ({ testId, expected }) => {
                    const el = document.querySelector(`[data-testid="${testId}"]`);
                    return el?.getAttribute('data-status') === expected;
                },
                { testId: 'request-status', expected: expectedStatus },
                { timeout: ATTEMPT_TIMEOUT, polling: 500 }
            );
            return true;
        } catch {
            const elapsed = Date.now() - startTime;
            const finalStatus = await getStatusFn();
            console.warn(
                `[waitForStatus] Not reached in ${elapsed}ms. Current: "${finalStatus}"`
            );
            return false;
        }
    };

    // Attempt 1
    if (await pollStatus()) return;

    // Slow API report
    const reportId = Date.now();
    await page.screenshot({
        path: `reports/slow-api-${reportId}.png`,
        fullPage: true,
    });

    // Attempt 2
    if (!(await pollStatus())) {
        const finalStatus = await getStatusFn();
        throw new Error(
            `[waitForStatus] FAILED: "${expectedStatus}" not reached after ${timeoutMs}ms. ` +
            `Current status: "${finalStatus}". See reports/slow-api-${reportId}.png`
        );
    }
}

export function generateUniqueRequest(): string {
    return `test-request-${Date.now()}`;
}