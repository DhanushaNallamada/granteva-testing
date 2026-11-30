// import { Page } from '@playwright/test';

// export class LoginPage {

//     constructor(private page: Page) {}

//     async navigate() {
//         await this.page.goto(
//             'https://grantalchemy.techvedika.com/login'
//         );
//     }

//     async login(email: string, password: string) {

//         await this.page
//             .getByPlaceholder('you@organization.com')
//             .fill(email);

//         await this.page
//             .locator('input[type="password"]')
//             .fill(password);

//         await this.page
//             .getByRole('button', {
//                 name: 'Sign in'
//             })
//             .click();
//     }
// }



import { Page, expect } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    // Navigate to Login Page
    async navigate() {
        await this.page.goto(
            'https://grantalchemy.techvedika.com/login',
            { waitUntil: 'domcontentloaded' }
        );

        console.log('Login page opened:', this.page.url());
    }

    // Login Method
    async login(email: string, password: string) {

        // Enter Email
        await this.page
            .getByPlaceholder('you@organization.com')
            .fill(email);

        // Enter Password
        await this.page
            .locator('input[type="password"]')
            .fill(password);

        // Click Sign In
        await this.page
            .getByRole('button', {
                name: 'Sign in'
            })
            .click();

        // Wait for login navigation or application response
        await this.page.waitForLoadState('domcontentloaded')
            .catch(() => {});

        // Debug information
        console.log('Current URL after login:', this.page.url());

    }

    // Verify successful login
    async verifyLogin() {
        await expect(this.page).not.toHaveURL(/login/);
    }
}
