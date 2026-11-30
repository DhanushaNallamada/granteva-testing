import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import dotenv from 'dotenv';

dotenv.config();

test('Validate Login Page UI Elements', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    // GrantEeva Logo
    await expect(page.locator('img[alt="GrantEeva"]')).toBeVisible();

    // Main Heading
    await expect(
        page.getByText('End-to-End Grant Lifecycle Management in One Platform')
    ).toBeVisible();

    // Description Text
    await expect(
        page.getByText(
            'Manage your entire grant lifecycle in one place'
        )
    ).toBeVisible();

    // Welcome Text
    await expect(page.getByText('Welcome!')).toBeVisible();

    // Sign In Subtitle
    await expect(
        page.getByText('Sign in to your account')
    ).toBeVisible();

    // Email Address Label
    await expect(
        page.getByText('Email address')
    ).toBeVisible();

    // Email Textbox
    await expect(
        page.locator('input[type="email"]')
    ).toBeVisible();

    // Password Label
    await expect(
        page.locator('label').filter({ hasText: 'Password' })
    ).toBeVisible();

    // Password Textbox
    await expect(
        page.locator('input[type="password"]')
    ).toBeVisible();

    // Eye Icon
    await expect(
        page.locator('button').filter({ has: page.locator('svg') }).first()
    ).toBeVisible();

    // Forgot Password Link
    await expect(
        page.getByRole('link', { name: /forgot password/i })
    ).toBeVisible();

    // Sign In Button
    await expect(
        page.getByRole('button', { name: /sign in/i })
    ).toBeVisible();

    // Sign Up Link
    await expect(
        page.getByText('Sign Up')
    ).toBeVisible();

    // Copyright Text
    await expect(
        page.getByText(/copyright/i)
    ).toBeVisible();
});