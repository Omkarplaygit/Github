import{test,expect}from'@playwright/test';
import Transferfunds from '../pages/transferfunds.js';
import Login  from '../pages/login.js';

test('Transfer Funds Test', async ({ page }) => {
    const login = new Login(page);
    const transferfunds = new Transferfunds(page); 
    
    await login.gotoLogin('https://banking.automatedscript.com/');
    await login.login('admin', 'admin123', '123456');
    await transferfunds.transferFunds();
    await transferfunds.availableBalance();
    await transferfunds.fillTransferDetails();
    await page.waitForTimeout(5000); // Wait for 2 seconds to allow the page to load
});
