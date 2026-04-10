import { Page, expect } from '@playwright/test';

export class DashboardPage {
    constructor(private page: Page) { }
    private requestTableId: string = 'requests-table';
    private requestCountId: string = 'request-count';
    private newRequestButtonId: string = 'new-request-button';
    private dashboardPageTitleId: string = 'dashboard-page';


    async clickNewRequest() {
        await this.page.getByTestId(this.newRequestButtonId).click();
    }

    async openRequestByText(text: string) {
        // Robust row selection: Find the row that strictly contains our unique text
        // Use filter which is often more stable in cross-browser scenarios
        const row = this.page.locator('tr').filter({ hasText: text });

        // Wait for the row to be attached to the DOM first
        try {
            await row.waitFor({ state: 'attached', timeout: 20_000 });
        } catch (e) {
            // Diagnostic: if not found, let's see what's in the table
            const tableText = await this.page.getByTestId(this.requestTableId).innerText();
            console.error(`Row NOT found. Searching for: "${text}". Table content snippet: ${tableText.substring(0, 200)}...`);
            throw e;
        }

        // Scroll it into view for visibility-based checks
        await row.scrollIntoViewIfNeeded();

        // Find and click the View link within that row
        const viewLink = row.locator('a[data-testid^="request-link-"]');
        await viewLink.waitFor({ state: 'visible', timeout: 15_000 });
        await viewLink.click();

        // Wait for navigation and initial page load
        await this.page.waitForLoadState('load');
    }

    async getStatus() {
        return await this.page.getByTestId('status').textContent();
    }

    async isPageLoaded() {
        return await this.page.getByTestId(this.dashboardPageTitleId).isVisible();
    }

    async isTableVisible() {
        return await this.page.getByTestId(this.requestTableId).isVisible();
    }

    async isTableEmpty() {
        return await this.page.getByTestId(this.requestTableId).textContent() === 'No requests found';
    }

    async waitForTableToPopulate() {
        // Wait for the count indicator to be attached
        const countIndicator = this.page.getByTestId(this.requestCountId);
        await countIndicator.waitFor({ state: 'attached', timeout: 30_000 });

        // Use a more robust check for the visible count
        await expect(async () => {
            const countStr = await this.page.locator('#visible-count').textContent();
            const count = parseInt(countStr || '0');
            expect(count).toBeGreaterThan(0);
        }).toPass({ timeout: 15_000 });

        // Extra time for Firefox rendering cycles
        await this.page.waitForTimeout(2000);
    }
}