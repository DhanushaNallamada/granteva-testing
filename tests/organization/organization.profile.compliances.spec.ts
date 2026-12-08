import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Compliances Validations', () => {

    test.describe.configure({ timeout: 120000 });

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickTab('Compliances');

        await organizationPage.verifyActiveTab('Compliances');

    });

    test('Verify compliance document link navigation', async () => {

        await organizationPage.verifyDocumentNavigation(
            '2025 Annual Comprehensive Financial Report',
            'https://www.cor.net/home/showpublisheddocument/45797/639105713291030000'
        );

    });

    test('Verify Browse Files button state before and after Edit', async () => {

        await organizationPage.verifyBrowseFilesDisabled();

        await organizationPage.clickEdit();

        await organizationPage.verifyBrowseFilesEnabled();

    });

});