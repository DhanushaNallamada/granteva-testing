
import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import dotenv from 'dotenv';

dotenv.config({ override: true });

const authFile = 'playwright/.auth/user.json';

setup('Authenticate', async ({ page }) => {

    const username = process.env.USERNAME;
    const password = process.env.PASSWORD;

    if (!username || !password) {
        throw new Error('Credentials are missing');
    }

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(username, password);
    await loginPage.verifyLogin();

    await page.context().storageState({
        path: authFile
    });

    // Verify successful login
    await expect(page).toHaveURL(
        /\/organizations\/[^/]+\/profile/,
        { timeout: 30000 }
    );

    console.log('Current URL after login:', page.url());
    // Save authentication state
    await page.context().storageState({
        path: authFile
    });

});
