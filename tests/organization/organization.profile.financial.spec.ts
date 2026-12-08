
import { expect, test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Financial Info Validations', () => {

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

    });

    test('Verify Financial Info card navigates to Financial Info tab',
        async () => {

            await organizationPage.clickTab('Basic Info');

            await organizationPage.verifyActiveTab('Basic Info');

            await organizationPage.verifyInactiveTab('Financial Info');

            await organizationPage.clickSummaryCard('Financial Info');

            await organizationPage.verifyActiveTab('Financial Info');

            await organizationPage.verifyInactiveTab('Basic Info');

            await organizationPage.verifyButton('Edit');

        }
    );

    test('Verify NICRA document preview in non-editable mode',
        async ({ page }) => {

            await organizationPage.clickSummaryCard('Financial Info');

            await organizationPage.verifyActiveTab('Financial Info');

            await organizationPage.verifyButton('Edit');

            await expect(page.locator('iframe, embed, object').first()).toBeVisible();

        }
    );

});
