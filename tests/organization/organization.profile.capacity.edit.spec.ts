import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Capacity Edit Validations', () => {

    test.describe.configure({ timeout: 90000 });

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        page.on('response', response => {
            if (response.status() >= 400) {
                console.log(
                    'API Error:',
                    response.status(),
                    response.url()
                );
            }
        });

        page.on('requestfailed', request => {
            console.log(
                'Request Failed:',
                request.url(),
                request.failure()?.errorText
            );
        });

        page.on('pageerror', error => {
            console.log('Page Error:', error.message);
        });

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickTab('Capacity');

        await organizationPage.verifyActiveTab('Capacity');

    });

    test('Verify Capacity tab field editability and scrolling', async () => {

        await organizationPage.clickEdit();

        await organizationPage.verifyEditActionButtons();

        await organizationPage.verifyTextboxField(
            'Total Employees'
        );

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