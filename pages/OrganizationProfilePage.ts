
import { Page, expect, test, Locator } from '@playwright/test';

export class OrganizationProfilePage {

    constructor(private page: Page) { }



    // ==================== Navigation ====================

    async navigate() {

        const organizationId = (globalThis as typeof globalThis & {
            process?: { env?: Record<string, string | undefined> };
        }).process?.env?.ORGANIZATION_ID;

        if (!organizationId) {
            throw new Error('ORGANIZATION_ID is missing in .env');
        }

        await this.page.goto(
            `/organizations/${organizationId}/profile`,
            {
                waitUntil: 'domcontentloaded',
                timeout: 30000
            }
        );

        await expect(
            this.page.getByRole('heading', {
                name: 'Organization Profile',
                exact: true
            })
        ).toBeVisible({ timeout: 30000 });

        await expect(
            this.page.getByRole('tablist')
        ).toBeVisible({ timeout: 15000 });
    }
    // ==================== Reusable Locators ====================

    getSummaryCard(cardName: string) {

        return this.page.locator('[data-slot="card"]').filter({
            has: this.page.getByText(cardName, {
                exact: true
            })
        });
    }

    getTab(tabName: string) {

        return this.page.getByRole('tablist')
            .getByRole('tab', {
                name: tabName,
                exact: true
            });
    }

    getButton(
        buttonName: string,
        scope: Page | Locator = this.page
    ) {

        return scope.getByRole('button', {
            name: buttonName,
            exact: true
        });
    }

    getEditButton() {

        return this.getButton('Edit');
    }

    getField(fieldName: string, isTagInput: boolean = false) {

        const panel = this.page.getByRole('tabpanel');

        if (isTagInput) {

            return panel
                .getByText(fieldName, { exact: false })
                .locator(
                    'xpath=ancestor::div[.//input[@placeholder="Add..."]][1]'
                )
                .getByPlaceholder('Add...', { exact: true });
        }

        return panel.getByLabel(fieldName, {
            exact: false
        });
    }

    // ==================== Card and Tab Validations ====================

    async clickSummaryCard(cardName: string) {

        await test.step(`Click ${cardName} summary card`, async () => {

            const card = this.getSummaryCard(cardName);

            await expect(card).toBeVisible();
            await card.click();

        });
    }

    async clickTab(tabName: string) {

        await test.step(`Click ${tabName} tab`, async () => {

            const tab = this.getTab(tabName);

            await expect(tab).toBeVisible();
            await tab.click();

        });
    }

    async verifyActiveTab(tabName: string) {

        await test.step(`Verify ${tabName} tab is active`, async () => {

            const tab = this.getTab(tabName);

            await expect(tab).toBeVisible();

            await expect(tab).toHaveAttribute(
                'aria-selected', 'true'
            );

            await expect(
                this.page.getByRole('tabpanel')
            ).toBeVisible({ timeout: 15000 });

        });
    }

    async verifyInactiveTab(tabName: string) {

        await test.step(`Verify ${tabName} tab is inactive`, async () => {

            await expect(
                this.getTab(tabName)
            ).toHaveAttribute('aria-selected', 'false');

        });
    }

    // ==================== Reusable Button Actions ====================

    async clickButton(
        buttonName: string,
        scope: Page | Locator = this.page,
        timeout: number = 5000
    ) {

        await test.step(`Click ${buttonName} button`, async () => {

            const button = this.getButton(buttonName, scope);

            await expect(button).toBeVisible({ timeout });

            await expect(button).toBeEnabled({ timeout });

            await button.scrollIntoViewIfNeeded({ timeout });

            await button.click({ timeout });

        });
    }

    async verifyButton(
        buttonName: string,
        scope: Page | Locator = this.page,
        verifyEnabled: boolean = true
    ) {

        await test.step(`Verify ${buttonName} button`, async () => {

            const button = this.getButton(buttonName, scope);

            await expect(button).toBeVisible();

            if (verifyEnabled) {
                await expect(button).toBeEnabled();
            }

        });
    }

    async clickEdit() {

        await this.clickButton(
            'Edit',
            this.page,
            15000
        );
    }
    async verifyEditActionButtons() {

        await this.verifyButton('Cancel');

        await this.verifyButton(
            'Save', this.page, false
        );

        await this.verifyButton(
            'Final Save & Submit', this.page, false
        );
    }

    // ==================== Reusable Field Validations ====================

    async verifyEditableField(
        fieldName: string,
        isTagInput: boolean = false
    ) {

        await test.step(`Verify ${fieldName} is editable`, async () => {

            const field = this.getField(fieldName, isTagInput);

            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();
            await expect(field).toBeEditable();

        });
    }

    async verifyNonEditableField(fieldName: string) {

        await test.step(`Verify ${fieldName} is not editable`, async () => {

            const field = this.getField(fieldName);

            await expect(field).toBeVisible();
            await expect(field).not.toBeEditable();

        });
    }

    async verifyEnabledDropdown(fieldName: string) {

        await test.step(`Verify ${fieldName} dropdown is enabled`, async () => {

            const field = this.getField(fieldName);

            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();

        });
    }

    async verifyDisabledDropdown(fieldName: string) {

        await test.step(`Verify ${fieldName} dropdown is disabled`, async () => {

            const field = this.getField(fieldName);

            await expect(field).toBeVisible();
            await expect(field).toBeDisabled();

        });
    }

    async verifyDropdownField(fieldName: string) {

        await test.step(`Verify ${fieldName} is a dropdown`, async () => {

            const field = this.getField(fieldName);

            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();
            await expect(field).toHaveRole('combobox');

        });
    }

    async verifyTextboxField(fieldName: string) {

        await test.step(`Verify ${fieldName} is an editable input`, async () => {

            const field = this.getField(fieldName)
                .and(this.page.locator('input'));

            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();
            await expect(field).toBeEditable();

        });
    }

    async verifyTextareaField(fieldName: string) {

        await test.step(`Verify ${fieldName} is an editable textarea`, async () => {

            const field = this.getField(fieldName)
                .and(this.page.locator('textarea'));

            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();
            await expect(field).toBeEditable();

        });
    }

    // ==================== Reusable Scroll Validations ====================

    async scrollToField(
        fieldName: string,
        isTagInput: boolean = false
    ) {

        await test.step(`Scroll to ${fieldName}`, async () => {

            const field = this.getField(fieldName, isTagInput);

            await field.scrollIntoViewIfNeeded();

            await expect(field).toBeVisible();
            await expect(field).toBeInViewport();

        });
    }

    async verifyVerticalScrollAvailable(
        fieldName: string,
        isTagInput: boolean = false
    ) {

        await test.step('Verify vertical scrolling is available', async () => {

            const field = this.getField(fieldName, isTagInput);

            await expect(field).toBeAttached();

            const isScrollable = await field.evaluate(element => {

                let parent = element.parentElement;

                while (parent) {

                    const style = window.getComputedStyle(parent);

                    const canScroll =
                        /auto|scroll/.test(style.overflowY) &&
                        parent.scrollHeight > parent.clientHeight;

                    if (canScroll) {
                        return true;
                    }

                    parent = parent.parentElement;
                }

                const root = document.scrollingElement;

                return !!root &&
                    root.scrollHeight > root.clientHeight;

            });

            expect(isScrollable).toBe(true);

        });
    }

    // ==================== Section Validations ====================

    async verifySectionHeading(headingName: string) {

        await test.step(`Verify ${headingName} heading`, async () => {

            await expect(
                this.page.getByRole('tabpanel').getByRole('heading', {
                    name: headingName,
                    exact: true
                })
            ).toBeVisible();

        });
    }

    async verifySectionDescription(description: string) {

        await test.step('Verify section description', async () => {

            await expect(
                this.page.getByRole('tabpanel').getByText(description, {
                    exact: true
                })
            ).toBeVisible();

        });
    }

    // ==================== Leadership - Assign Owner ====================

    async clickChangeOwner() {

        await this.clickButton('Change owner');
    }

    getAssignOwnerPopup() {

        return this.page.getByRole('dialog', {
            name: 'Assign owner',
            exact: true
        });
    }

    async verifyAssignOwnerPopup() {

        await test.step('Verify Assign owner popup', async () => {

            const popup = this.getAssignOwnerPopup();

            await expect(popup).toBeVisible();

            await expect(
                popup.getByRole('heading', {
                    name: 'Assign owner',
                    exact: true
                })
            ).toBeVisible();

            await expect(
                popup.getByText(
                    'Choose who owns Core Division. Search to find an eligible user.'
                )
            ).toBeVisible();

            const dropdown = popup.getByRole('combobox');

            await expect(dropdown).toBeVisible();
            await expect(dropdown).toBeEnabled();

            await this.verifyButton('Cancel', popup, false);
            await this.verifyButton('Save', popup, false);

        });
    }

    async cancelAssignOwnerPopup() {

        await test.step('Cancel Assign owner popup', async () => {

            const popup = this.getAssignOwnerPopup();

            await this.clickButton('Cancel', popup);

            await expect(popup).toBeHidden();

        });
    }

    // ==================== Leadership - Board Members ====================

    async verifyAddMemberButton() {

        await test.step('Verify Add Member button', async () => {

            const button = this.getButton('Add Member');

            await button.scrollIntoViewIfNeeded();

            await expect(button).toBeVisible();
            await expect(button).toBeInViewport();
            await expect(button).toBeEnabled();

        });
    }

    async clickAddMember() {

        await this.clickButton('Add Member');
    }

    // ==================== Reusable Document Preview ====================

    getDocumentPreviewButton(fileName: string) {

        return this.page.getByRole('tabpanel')
            .getByRole('row')
            .filter({
                hasText: fileName
            })
            .getByRole('button');
    }

    async verifyDocumentPreview(fileName: string) {

        await test.step(`Verify document preview for ${fileName}`, async () => {

            const previewButton =
                this.getDocumentPreviewButton(fileName);

            await previewButton.scrollIntoViewIfNeeded();

            await expect(previewButton).toBeVisible();
            await expect(previewButton).toBeInViewport();
            await expect(previewButton).toBeEnabled();

            const [previewPage] = await Promise.all([

                this.page.waitForEvent('popup'),

                previewButton.click()

            ]);

            try {

                await expect(previewPage).toHaveURL(
                    /^blob:/,
                    { timeout: 15000 }
                );

            } finally {

                await previewPage.close();

            }

        });
    }

    async clickManageDivision() {

        const manageDivision = this.page.getByText(
            'Manage Division', { exact: true }
        );

        await manageDivision.scrollIntoViewIfNeeded();

        await expect(manageDivision).toBeVisible();

        await expect(manageDivision).toBeEnabled();

        await manageDivision.click();
    }

    async verifyDivisionNavigation() {

        await expect(this.page).toHaveURL(
            /\/departments\/?$/,
            { timeout: 30000 }
        );
    }

    async verifyBrowseFilesDisabled() {

        const browseFiles = this.page.getByRole('button', {
            name: 'Browse Files',
            exact: true
        });

        await browseFiles.scrollIntoViewIfNeeded();

        await expect(browseFiles).toBeVisible();

        await expect(browseFiles).toBeDisabled();
    }

    async verifyBrowseFilesEnabled() {

        const browseFiles = this.page.getByRole('button', {
            name: 'Browse Files',
            exact: true
        });

        await browseFiles.scrollIntoViewIfNeeded();

        await expect(browseFiles).toBeEnabled({
            timeout: 30000
        });
    }

    async verifyDocumentNavigation(
        documentName: string,
        expectedURL: string
    ) {

        const documentLink = this.page.getByText(
            documentName, { exact: true }
        );

        await documentLink.scrollIntoViewIfNeeded();

        await expect(documentLink).toBeVisible();

        const [newPage] = await Promise.all([
            this.page.waitForEvent('popup'),
            documentLink.click()
        ]);

        await expect(newPage).toHaveURL(expectedURL, {
            timeout: 30000
        });

        await newPage.close();
    }

}
