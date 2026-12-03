
import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.use({
    storageState: {
        cookies: [],
        origins: []
    }
});

test.describe('Login Page Validations', () => {

    let loginPage: LoginPage;

    const validEmail = process.env.EMAIL || process.env.USERNAME;
    const validPassword = process.env.PASSWORD;

    const invalidEmail = 'invalid@example.invalid';
    const invalidPassword = 'InvalidPassword123!';
    const testPassword = 'TestPassword123!';

    test.setTimeout(60000);

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await loginPage.navigate();
        await loginPage.verifyLoginPage();
    });

    test('Validate Login Page UI Elements', async () => {

        await loginPage.verifyLoginPage();
    });

    test('Verify login with both fields empty', async () => {

        await loginPage.clickSignIn();

        await loginPage.verifyRequiredField('Email');
        await loginPage.verifyRequiredField('Password');
    });

    test('Verify login with empty email', async () => {

        await loginPage.enterPassword(testPassword);
        await loginPage.clickSignIn();

        await loginPage.verifyRequiredField('Email');
    });

    test('Verify login with empty password', async () => {

        await loginPage.enterEmail(invalidEmail);
        await loginPage.clickSignIn();

        await loginPage.verifyRequiredField('Password');
    });

    test('Verify invalid email format', async () => {

        await loginPage.enterEmail('invalidemail');
        await loginPage.enterPassword(testPassword);
        await loginPage.clickSignIn();

        await loginPage.verifyInvalidEmailFormat();
    });

    test('Verify login with invalid email and valid password', async () => {

        if (!validPassword) {
            throw new Error('Password is missing in .env');
        }

        await loginPage.login(
            invalidEmail,
            validPassword
        );

        await loginPage.verifyLoginError();
    });

    test('Verify login with valid email and invalid password', async () => {

        if (!validEmail) {
            throw new Error('Email is missing in .env');
        }

        await loginPage.login(
            validEmail,
            invalidPassword
        );

        await loginPage.verifyLoginError();
    });

    test('Verify login with invalid email and invalid password', async () => {

        await loginPage.login(
            invalidEmail,
            invalidPassword
        );

        await loginPage.verifyLoginError();
    });

    test('Verify password is masked by default', async () => {

        await loginPage.enterPassword(testPassword);
        await loginPage.verifyPasswordMasked();
    });

    test('Verify password visibility ON', async () => {

        await loginPage.enterPassword(testPassword);
        await loginPage.togglePasswordVisibility();
        await loginPage.verifyPasswordVisible();
    });

    test('Verify password visibility OFF', async () => {

        await loginPage.enterPassword(testPassword);

        await loginPage.togglePasswordVisibility();
        await loginPage.verifyPasswordVisible();

        await loginPage.togglePasswordVisibility();
        await loginPage.verifyPasswordMasked();
    });

    test('Verify successful login with valid credentials', async () => {

        if (!validEmail || !validPassword) {
            throw new Error('Login credentials are missing in .env');
        }

        await loginPage.login(
            validEmail,
            validPassword
        );

        await loginPage.verifyLogin();
    });
});
