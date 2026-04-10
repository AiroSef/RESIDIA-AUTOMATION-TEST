import { test } from '@playwright/test';
import { generateUniqueRequest } from '@utils/helpers';
import { Requester } from '@actors/Requester';
import { Reviewer } from '@actors/Reviewer';
import { Claimer } from '@actors/Claimer';

test('full workflow', { tag: '@regression' }, async ({ browser }) => {
    test.setTimeout(180_000);
    const requestText = generateUniqueRequest();

    // 1. REQUESTER: Create a request and wait for AI analysis
    const requesterActor = new Requester(await browser.newPage());
    await requesterActor.login();

    await test.step('Create request', async () => {
        await requesterActor.createRequest(requestText, requestText);
    });

    await test.step('Wait for AI analysis', async () => {
        // AI analysis process (20-45s) transitions status to ready_for_review
        await requesterActor.waitForStatus('ready_for_review');
    });

    // 2. REVIEWER: Approve the specific request
    const reviewerActor = new Reviewer(await browser.newPage());
    await reviewerActor.login();

    await test.step('Approve request', async () => {
        await reviewerActor.approveRequest(requestText);
    });

    await test.step('Wait for approval', async () => {
        await reviewerActor.waitForStatus('approved');
    });

    // 3. CLAIMER: Claim the specific request
    const claimerActor = new Claimer(await browser.newPage());
    await claimerActor.login();

    await test.step('Claim request', async () => {
        await claimerActor.claimRequest(requestText);
    });

    await test.step('Wait for claim', async () => {
        await claimerActor.waitForStatus('claimed');
    });
});