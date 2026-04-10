import { Page } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { DashboardPage } from '@pages/DashboardPage';
import { RequestPage } from '@pages/RequestPage';
import { users } from '@utils/test-data';
import { waitForAppReady, waitForStatusInRange } from '@utils/helpers';

export class Claimer {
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
        await this.loginPage.login(users.claimer.email, users.claimer.password);
    }

    async claimRequest(text: string) {
        await this.dashboard.waitForTableToPopulate();
        await this.dashboard.openRequestByText(text);
        
        await this.waitForStatus('approved');
        
        await this.request.openClaimModal();
        await this.request.confirmClaim();
    }

    async waitForStatus(status: string) {
        await waitForStatusInRange(
            this.page,
            () => this.request.getStatus(),
            status
        );
    }
}
