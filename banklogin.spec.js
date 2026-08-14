import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://banking.automatedscript.com/login.html');
  await page.getByText('Internet Banking Login Secure').click();
  await page.getByRole('textbox', { name: 'Customer ID / Username' }).click();
  await page.getByRole('textbox', { name: 'Customer ID / Username' }).fill('admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('textbox', { name: 'Security Code' }).click();
  await page.getByRole('textbox', { name: 'Security Code' }).fill('123456');
  await page.getByRole('button', { name: 'LOGIN' }).click();
  await page.getByRole('button', { name: 'Transfer Funds' }).click();
  await page.locator('#transferType').selectOption('same');
  await page.locator('#beneficiary').selectOption('Self Savings');
  await page.locator('#scheduleDate').fill('2026-08-03');
  await page.getByPlaceholder('Enter amount').click();
  await page.getByPlaceholder('Enter amount').fill('40000');
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.getByRole('button', { name: 'Cancel' }).click();
  await page.getByRole('button', { name: 'Proceed' }).click();
let extractedOtp = '';

page.once('dialog', dialog => {
    const message = dialog.message();
    console.log(`Dialog message: ${message}`);
    
    // Fix: use message.match instead of otp.match
    const match = message.match(/\d+/); 
    if (match) {
        // Fix: Assign the value to our external variable without using 'const'
        extractedOtp = match[0]; 
    }
    dialog.accept();
});
  await page.getByRole('button', { name: 'Confirm' }).click();
  await page.getByRole('textbox', { name: 'Enter OTP' }).click();
  await page.getByRole('textbox', { name: 'Enter OTP' }).fill(extractedOtp);
  await page.getByRole('button', { name: 'Verify OTP' }).click();
  await page.getByRole('button', { name: 'Done' }).click();
});

// i want this code to be converted into page objetc model
