import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Leadership Validations', () => {

    test.describe.configure({ timeout: 120000 });

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickTab('Leadership');

        await organizationPage.verifyActiveTab('Leadership');

    });

    test('Verify Manage Division link navigates to Division page', async () => {

        await organizationPage.clickManageDivision();

        await organizationPage.verifyDivisionNavigation();

    });

});