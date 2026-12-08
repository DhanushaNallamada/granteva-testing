
import { test } from '@playwright/test';
import { OrganizationProfilePage } from '../../pages/OrganizationProfilePage';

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
            async ({ page }) => {

                const initialTab = data.tab === 'Basic Info'
                    ? 'Leadership'
                    : 'Basic Info';

                await organizationPage.clickTab(initialTab);

                await organizationPage.verifyActiveTab(initialTab);

                await organizationPage.verifyInactiveTab(data.tab);

                await organizationPage.clickSummaryCard(data.card);

                await organizationPage.verifyActiveTab(data.tab);

                await organizationPage.verifyInactiveTab(initialTab);

               //await page.getByRole('textbox', { name: 'Email address' }).click();
               await page.getByRole('textbox', { name: 'Email address' }).fill('co');
               await page.getByRole('textbox', { name: 'Email address' }).click();
               await page.getByRole('textbox', { name: 'Email address' }).fill('coradmin@yopmail.com');
               await page.getByRole('textbox', { name: 'Password' }).click();
               await page.getByRole('textbox', { name: 'Password' }).click();
               await page.getByRole('textbox', { name: 'Password' }).fill('Password@123');
               await page.getByRole('button', { name: 'Sign in' }).click();
               await page.getByText('Org Capacity').click();
               //await page.getByRole('button', { name: 'Edit' }).click();await organizationPage.verifyHeadquartersZipCodeEditable();

                await organizationPage.scrollToField('Year Established');

                await organizationPage.verifyEditableField('Year Established');

            }
        );

    }

    

});
