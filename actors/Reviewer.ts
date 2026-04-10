import { Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { RequestPage } from '@pages/RequestPage';
import { users } from '@utils/test-data';
import { waitForAppReady, waitForStatusInRange } from '@utils/helpers';

export class Reviewer {
    private loginPage: LoginPage;
    private dashboard: DashboardPage;
    private request: RequestPage;

    constructor(private page: Page) {
        this.loginPage = new LoginPage(this.page);
        this.dashboard = new DashboardPage(this.page);
        this.request = new RequestPage(this.page);
    }

    async login() {
        await waitForAppReady(this.page);
        await this.loginPage.login(users.reviewer.email, users.reviewer.password);
    }

    async approveRequest(text: string) {
        await this.dashboard.waitForTableToPopulate();
        await this.dashboard.openRequestByText(text);
        
        await this.waitForStatus('ready_for_review');
        
        await this.request.openApproveModal();
        await this.request.confirmApprove();
    }

    async declineRequest(text: string) {
        await this.dashboard.waitForTableToPopulate();
        await this.dashboard.openRequestByText(text);
        
        await this.waitForStatus('ready_for_review');
        
        await this.request.openApproveModal();
        await this.request.cancelApprove(); // Or decline if there's a specific decline action, using cancelApprove for now
    }

    async waitForStatus(status: string) {
        await waitForStatusInRange(
            this.page,
            () => this.request.getStatus(),
            status
        );
    }

    async isPageLoadedAndTableIsVisible() {
        await this.dashboard.isPageLoaded();
        await this.dashboard.isTableVisible();
    }
}
