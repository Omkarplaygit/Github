import { test, expect } from '@playwright/test';
import Login from '../pages/login.js';
import Dashboard from '../pages/dashborad.js';
import jsonreader from '../Utility/jsonreader.js';

const testData = jsonreader.getData('../test data/qa.json');

test('Account Details', async ({ page }) => {
     const login = new Login(page);
    const dashboard = new Dashboard(page);

    await login.gotoLogin(testData.url);
    await login.login(testData.username, testData.password, testData.securityCode);

    await page.goto(testData.dashboardUrl);
    await dashboard.accountDetails();
    await dashboard.accountType();
    await page.waitForTimeout(2000); // Wait for 2 seconds to allow the page to load
    const accountType = page.getByText('Account Type: current');
    console.log('Account Type:', await accountType.textContent());
    await expect(accountType).toHaveText('Account Type: Current');


});

