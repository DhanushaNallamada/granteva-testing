import { test, expect } from '@playwright/test';

test('Verify saved authentication', async ({ page }) => {

    await page.goto('https://grantalchemy.techvedika.com');

    await expect(
        page.getByRole('heading', {
            name: 'Organization Profile'
        })
    ).toBeVisible();

    console.log('Authentication verified successfully');
});