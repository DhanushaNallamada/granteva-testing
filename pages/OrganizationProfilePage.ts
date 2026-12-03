
import { Page, expect } from '@playwright/test';

export class OrganizationProfilePage {

    constructor(private page: Page) { }

    // Navigate to Organization Profile page
    async navigate() {

        const organizationId = process.env.ORGANIZATION_ID;

        if (!organizationId) {
            throw new Error('ORGANIZATION_ID is missing in .env');
        }

        await this.page.goto(
            `/organizations/${organizationId}/profile`
        );

        await expect(
            this.page.getByRole('heading', {
                name: 'Organization Profile',
                exact: true
            })
        ).toBeVisible();
    }

    // Reusable locator for summary cards
    getSummaryCard(cardName: string) {

        return this.page.locator(
            'div[data-slot="card"].cursor-pointer'
        ).filter({
            has: this.page.getByText(cardName, {
                exact: true
            })
        });

    }

    // Reusable locator for navigation tabs
    getTab(tabName: string) {

        return this.page.getByRole('tablist')
            .getByRole('tab', {
                name: tabName,
                exact: true
            });

    }

    // Click summary card
    async clickSummaryCard(cardName: string) {

        const card = this.getSummaryCard(cardName);

        await expect(card).toBeVisible();
        await card.click();

        console.log(`Clicked summary card: ${cardName}`);

    }

    // Click navigation tab
    async clickTab(tabName: string) {

        const tab = this.getTab(tabName);

        await expect(tab).toBeVisible();
        await tab.click();

    }

    // Verify selected tab
    async verifyActiveTab(tabName: string) {

        const tab = this.getTab(tabName);

        await expect(tab).toBeVisible();

        await expect(tab).toHaveAttribute(
            'aria-selected', 'true'
        );

        console.log(`${tabName} tab validation successful`);

    }

    // Verify tab is not selected
    async verifyInactiveTab(tabName: string) {

        await expect(
            this.getTab(tabName)
        ).toHaveAttribute('aria-selected', 'false');

    }

    // Reusable locator for Edit button
    getEditButton() {

        return this.page.getByRole('button', {
            name: 'Edit',
            exact: true
        });

    }

    // Click Edit button
    async clickEdit() {

        const editButton = this.getEditButton();

        await expect(editButton).toBeVisible();
        await expect(editButton).toBeEnabled();

        await editButton.click();

    }

    // Reusable locator for fields
    getField(fieldName: string) {

        return this.page.getByRole('tabpanel')
            .getByLabel(fieldName, { exact: false });

    }

    // Verify editable textbox
    async verifyEditableField(fieldName: string) {

        const field = this.getField(fieldName);

        await expect(field).toBeVisible();
        await expect(field).toBeEnabled();
        await expect(field).toBeEditable();

        console.log(`${fieldName} is editable`);

    }

    // Verify non-editable textbox
    async verifyNonEditableField(fieldName: string) {

        const field = this.getField(fieldName);

        await expect(field).toBeVisible();
        await expect(field).not.toBeEditable();

        console.log(`${fieldName} is not editable`);

    }

    // Verify enabled dropdown
    async verifyEnabledDropdown(fieldName: string) {

        const field = this.getField(fieldName);

        await expect(field).toBeVisible();
        await expect(field).toBeEnabled();

        console.log(`${fieldName} dropdown is enabled`);

    }

    // Verify disabled dropdown
    async verifyDisabledDropdown(fieldName: string) {

        const field = this.getField(fieldName);

        await expect(field).toBeVisible();
        await expect(field).toBeDisabled();

        console.log(`${fieldName} dropdown is disabled`);

    }


}
