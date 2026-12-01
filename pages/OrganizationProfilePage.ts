
import { Page, expect } from '@playwright/test';

export class OrganizationProfilePage {

    constructor(private page: Page) {}

    // Navigate to Organization Profile page
    async navigate() {

        await this.page.goto(
            'https://grantalchemy.techvedika.com/organizations/e0b15495-424a-42ca-a7a6-1bc8b89331c5/profile'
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

}
