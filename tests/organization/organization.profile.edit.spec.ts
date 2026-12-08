
import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Capacity Edit Validations', () => {

    test.describe.configure({ timeout: 120000 });

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickTab('Capacity');

        await organizationPage.verifyActiveTab('Capacity');

        await organizationPage.clickEdit();

    });

    test('Verify Capacity tab field editability and scrolling', async () => {

        await organizationPage.verifyEditActionButtons();

        await organizationPage.verifyTextboxField('Total Employees');

        await organizationPage.verifyTextboxField(
            'Full-Time Equivalent (FTE)'
        );

        await organizationPage.verifyEditableField(
            'Expertise & Skills', true
        );

        await organizationPage.verifyVerticalScrollAvailable(
            'Total Employees'
        );

        await organizationPage.scrollToField(
            'Industries / Domains Served', true
        );

        await organizationPage.verifyEditableField(
            'Industries / Domains Served', true
        );

    });

});
