
import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Capacity Edit Validations', () => {

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickSummaryCard('Org Capacity');

        await organizationPage.verifyActiveTab('Capacity');

        await organizationPage.clickEdit();

    });

    test('Verify Capacity tab field editability and scrolling',
        async () => {

            await organizationPage.verifyEditActionButtons();

            await organizationPage.verifyEditableField(
                'Total Employees'
            );

            await organizationPage.verifyEditableField(
                'Full-Time Equivalent (FTE)'
            );

            await organizationPage.verifyEditableField(
                'Expertise & Skills', true
            );

            await organizationPage.verifyVerticalScrollAvailable(
                'Industries / Domains Served', true
            );

            await organizationPage.scrollToField(
                'Industries / Domains Served', true
            );

            await organizationPage.verifyEditableField(
                'Industries / Domains Served', true
            );

        }
    );

});
