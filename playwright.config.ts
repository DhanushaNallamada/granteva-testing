
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({
    override: true,
    quiet: true
});

if (!process.env.BASE_URL) {
    throw new Error('BASE_URL is missing in .env');
}

export default defineConfig({

    testDir: './tests',

    use: {
        baseURL: process.env.BASE_URL,
        ignoreHTTPSErrors: true,
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
    },

    projects: [

        {
            name: 'setup',
            testMatch: /auth\.setup\.ts$/,
        },

        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox'],
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari'],
                storageState: 'playwright/.auth/user.json',
            },
            dependencies: ['setup'],
        },

    ],
});
