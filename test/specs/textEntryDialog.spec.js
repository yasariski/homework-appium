const alertDialogPage = require('../pageobjects/alertDialog.page');
const assert = require('assert');

describe('Text Entry Dialog Test', () => {
    const testData = {
        username: 'TestUser123',
        password: 'SecurePassword@456'
    };
    
    before(async () => {
        console.log('\n==========================================');
        console.log('Starting Test: Text Entry Dialog');
        console.log('==========================================\n');
    });
    
    beforeEach(async () => {
        console.log('\n--- Starting New Test Case ---');
    });
    
    it('Should successfully fill and verify name and password fields in Text Entry Dialog', async () => {
        console.log('\n Test Scenario:');
        console.log('1. Navigate to App > Alert Dialogs > Text Entry Dialog');
        console.log('2. Fill name and password fields');
        console.log('3. Verify entered values match input');
        console.log('---');
        
        console.log('\n Step 1: Navigating to Text Entry Dialog...');
        await alertDialogPage.navigateToTextEntryDialog();
        await browser.pause(1000); // Small pause untuk stability
        
        console.log('\n Step 2: Filling credentials...');
        await alertDialogPage.fillCredentials(testData.username, testData.password);
        await browser.pause(500); // Small pause untuk stability
        
        console.log('\n Step 3: Verifying entered values...');
        const nameValue = await alertDialogPage.getNameValue();
        const passwordValue = await alertDialogPage.getPasswordValue();
        
        console.log('\n Verification:');
        
        assert.strictEqual(nameValue, testData.username, 
            `Name field mismatch! Expected: "${testData.username}", Got: "${nameValue}"`);
        console.log(`Name field verified: "${nameValue}"`);
        
        assert.ok(passwordValue && passwordValue.length > 0, 
            `Password field is empty!`);
        console.log(`Password field verified (masked): "${passwordValue}"`);
        console.log(`Expected length: ${testData.password.length}, Got: ${passwordValue.length} characters`);
        
        console.log('\n All verifications passed!');
        
        await alertDialogPage.clickOk();
        await browser.pause(500);
    });
    
    afterEach(async function() {
        console.log('\n--- Test Case Completed ---');
        
        if (this.currentTest && this.currentTest.state === 'failed') {
            console.log('Test failed! Taking screenshot...');
            const screenshotPath = `./screenshots/FAILED_${Date.now()}.png`;
            await browser.saveScreenshot(screenshotPath);
            console.log(`📸 Screenshot saved: ${screenshotPath}`);
        }
    });
    
    after(async () => {
        console.log('\n==========================================');
        console.log('Text Entry Dialog Test Completed!');
        console.log('==========================================\n');
    });
});
