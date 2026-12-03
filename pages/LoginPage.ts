
import { Page, expect, test } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) { }

    async navigate() {
        await test.step('Navigate to Login Page', async () => {
            const loginPath = process.env.LOGIN_PATH;

            if (!loginPath) {
                throw new Error('LOGIN_PATH is missing in .env');
            }

            await this.page.goto(loginPath);
        });
    }

    getEmailField() {
        return this.page.getByPlaceholder(
            'you@organization.com'
        );
    }

    getPasswordField() {
        return this.page.locator(
            'input[type="password"], input[type="text"]'
        ).filter({
            hasNot: this.page.locator('input')
        }).and(
            this.page.locator('input').filter({
                hasNot: this.page.locator('input')
            })
        ).and(
            this.page.locator('input:not([type="email"])')
        );
    }

    getSignInButton() {
        return this.page.getByRole('button', {
            name: 'Sign in',
            exact: true
        });
    }

    getEyeIcon() {
        return this.page.locator('button').filter({
            has: this.page.locator('svg')
        }).first();
    }

    async enterEmail(email: string) {
        await test.step('Enter email address', async () => {
            await this.getEmailField().fill(email);
        });
    }

    async enterPassword(password: string) {
        await test.step('Enter password', async () => {
            await this.getPasswordField().fill(password);
        });
    }

    async clickSignIn() {
        await test.step('Click Sign In button', async () => {
            await this.getSignInButton().click();
        });
    }

    async login(email: string, password: string) {
        await test.step('Perform login', async () => {
            await this.enterEmail(email);
            await this.enterPassword(password);
            await this.clickSignIn();
        });
    }

    async verifyLogin() {
        await test.step('Verify successful login', async () => {

            await expect(this.page).toHaveURL(
                /\/organizations\/[^/]+\/profile/,
                { timeout: 30000 }
            );

            await expect(
                this.page.getByRole('heading', {
                    name: 'Organization Profile',
                    exact: true
                })
            ).toBeVisible();

        });
    }

    async verifyLoginPage() {
        await test.step('Verify user remains on Login Page', async () => {

            await expect(this.page).toHaveURL(
                /\/login\/?$/
            );

            await expect(
                this.getSignInButton()
            ).toBeVisible();

        });
    }

    async verifyLoginError() {
        await test.step('Verify invalid credentials error', async () => {

            await expect(
                this.page.getByText(
                    /invalid credentials|invalid email or password|incorrect email or password|invalid username or password|authentication failed|login failed/i
                ).first()
            ).toBeVisible({ timeout: 15000 });

            await this.verifyLoginPage();

        });
    }

    async verifyRequiredField(
        fieldName: 'Email' | 'Password'
    ) {
        await test.step(
            `Verify ${fieldName} mandatory field validation`,
            async () => {

                const field = fieldName === 'Email'
                    ? this.getEmailField()
                    : this.getPasswordField();

                await expect(field).toHaveValue('');

                const errorPattern = fieldName === 'Email'
                    ? /email.*required|required.*email|enter.*email/i
                    : /password.*required|required.*password|enter.*password/i;

                await expect.poll(async () => {

                    const nativeValidation = await field.evaluate(
                        (element: HTMLInputElement) =>
                            element.validity.valueMissing
                    );

                    const customValidation = await this.page
                        .getByText(errorPattern)
                        .first()
                        .isVisible();

                    const fieldInvalid =
                        await field.getAttribute('aria-invalid') === 'true';

                    return nativeValidation ||
                        customValidation ||
                        fieldInvalid;

                }, {
                    message: `${fieldName} required validation not displayed`,
                    timeout: 10000
                }).toBe(true);

                await this.verifyLoginPage();

            }
        );
    }

    async verifyInvalidEmailFormat() {
        await test.step('Verify invalid email format validation', async () => {

            await expect.poll(async () => {

                return this.getEmailField().evaluate(
                    (element: HTMLInputElement) =>
                        element.validity.typeMismatch
                );

            }).toBe(true);

            await this.verifyLoginPage();

        });
    }

    async togglePasswordVisibility() {
        await test.step('Click password visibility icon', async () => {
            await this.getEyeIcon().click();
        });
    }

    async verifyPasswordMasked() {
        await test.step('Verify password is masked', async () => {

            await expect(
                this.getPasswordField()
            ).toHaveAttribute('type', 'password');

        });
    }

    async verifyPasswordVisible() {
        await test.step('Verify password is visible', async () => {

            await expect(
                this.getPasswordField()
            ).toHaveAttribute('type', 'text');

        });
    }
}
