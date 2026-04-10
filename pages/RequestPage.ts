import { Page } from '@playwright/test';

export class RequestPage {
    constructor(private page: Page) { }

    private newRequestButton: string = 'new-request-button';
    private requestPageId: string = "new-request-page";
    private requestTitleInput: string = 'request-title-input';
    private requestDescriptionInput: string = 'request-description-input';
    private submitRequestButton: string = 'submit-request-button';

    async openNewRequestPage() {
        const btn = this.page.getByTestId(this.newRequestButton);
        await btn.waitFor({ state: 'visible', timeout: 30_000 });
        await btn.click();
        await this.page.getByTestId(this.requestPageId).waitFor({ state: 'visible', timeout: 15_000 });
    }

    async submitRequest(title: string, description: string) {
        await this.page.getByTestId(this.requestTitleInput).fill(title);
        await this.page.getByTestId(this.requestDescriptionInput).fill(description);
        await this.page.getByTestId(this.submitRequestButton).click();
        await this.page.waitForURL(/\/requests\/req-[\w-]+/, { timeout: 15_000 });
    }

    async getStatus(): Promise<string | null> {
        try {
            const el = this.page.getByTestId('request-status');
            await el.waitFor({ state: 'attached', timeout: 5_000 });
            return await el.getAttribute('data-status');
        } catch {
            return null;
        }
    }

    // Modal Interactions - Scoped to IDs to avoid strict mode violations
    
    async openApproveModal() {
        await this.page.getByTestId('approve-button').click();
    }

    async confirmApprove() {
        const modal = this.page.locator('#approve-modal');
        await modal.getByTestId('confirm-button').click();
    }

    async cancelApprove() {
        const modal = this.page.locator('#approve-modal');
        await modal.getByTestId('cancel-button').click();
    }

    async openClaimModal() {
        await this.page.getByTestId('claim-button').click();
    }

    async confirmClaim() {
        const modal = this.page.locator('#claim-modal');
        await modal.getByTestId('confirm-button').click();
    }

    async cancelClaim() {
        const modal = this.page.locator('#claim-modal');
        await modal.getByTestId('cancel-button').click();
    }
}