const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig ({
    reporter: [
        ['html'], //playwright html report
        ['line'], //console report
        //['allure-playwright']//Allure report
    ],
    projects:[
        {
            name: 'Chromium',
            use: {
                ...devices['Desktop Chrome'],
            },
        },
        {
            name: 'Firefox',
            use: {
                ...devices['Desktop Firefox'],
            },
        },
        {
            name: 'WebKit',
            use: {
                ...devices['Desktop Safari'],
            },
        },
    ],
    use: {
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        video: 'retain-on-failure',
        fullyParallel: false,
        workers: 1,
    }
});