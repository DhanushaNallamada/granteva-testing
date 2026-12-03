
import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

test.describe('Organization Profile - Edit Validations', () => {

    let organizationPage: OrganizationProfilePage;

    test.beforeEach(async ({ page }) => {

        organizationPage = new OrganizationProfilePage(page);

        await organizationPage.navigate();

        await organizationPage.clickTab('Basic Info');

        await organizationPage.verifyActiveTab('Basic Info');

    });

    test('Verify Basic Info field editability after clicking Edit',
        async () => {

            await organizationPage.clickEdit();

            await organizationPage.verifyNonEditableField(
                'Organization Name'
            );

            await organizationPage.verifyNonEditableField(
                'Website'
            );

            await organizationPage.verifyDisabledDropdown(
                'Organization Type'
            );

            await organizationPage.verifyEnabledDropdown(
                'IRS Designation'
            );

            await organizationPage.verifyEditableField(
                'ZIP Code'
            );

            await organizationPage.verifyEditableField(
                'Year Established'
            );

        }
    );

});
