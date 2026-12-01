
import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../pages/OrganizationProfilePage';

const navigationData = [

    { card: 'Basic Info', tab: 'Basic Info' },
    { card: 'Leadership', tab: 'Leadership' },
    { card: 'Org Capacity', tab: 'Capacity' },
    { card: 'Financial Info', tab: 'Financial Info' },
    { card: 'Compliances', tab: 'Compliances' },
    { card: 'Grant Experience', tab: 'Grant Experience' },
    { card: 'Knowledge Base', tab: 'Knowledge Base' },
    { card: 'Screening Filters', tab: 'Screening Filters' }

];

test.describe('Organization Profile - Card Navigation', () => {

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

    });

    for (const data of navigationData) {

        test(
            `Verify ${data.card} card navigates to ${data.tab} tab`,
            async () => {

                // Select a different tab initially
                const initialTab = data.tab === 'Basic Info'
                    ? 'Leadership'
                    : 'Basic Info';

                await organizationPage.clickTab(initialTab);

                // Verify initial tab is selected
                await organizationPage.verifyActiveTab(initialTab);

                // Verify target tab is inactive before clicking
                await organizationPage.verifyInactiveTab(data.tab);

                // Click summary card
                await organizationPage.clickSummaryCard(data.card);

                // Verify corresponding tab is selected
                await organizationPage.verifyActiveTab(data.tab);

                // Verify previous tab is no longer selected
                await organizationPage.verifyInactiveTab(initialTab);

            }
        );

    }

});
