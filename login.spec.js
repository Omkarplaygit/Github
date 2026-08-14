import{test, expect} from '@playwright/test';
import Login  from '../pages/login.js';
import jsonreader from '../Utility/jsonreader.js';
import path from 'path';

const testData = jsonreader.getData('../test data/qa.json');

test('Login test', async ({ page }) => {
    const login = new Login(page);
  await login.gotoLogin(testData.url);
  await login.login(testData.username, testData.password, testData.securityCode);
  await page.waitForTimeout(5000); // Wait for 2 seconds to allow the page to load
  await expect(page).toHaveURL('https://banking.automatedscript.com/dashboard.html');
});
