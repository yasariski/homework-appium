class AlertDialogPage {
    get appMenu() { 
        return $('~App'); 
    }
    
    get alertDialogsMenu() { 
        return $('~Alert Dialogs'); 
    }
    
    get textEntryDialogMenu() { 
        return $('~Text Entry dialog'); 
    }
    
    get nameField() { 
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]'); 
    }
    
    get passwordField() { 
        return $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]'); 
    }
    
    get okButton() { 
        return $('//android.widget.Button[@resource-id="android:id/button1"]'); 
    }
    
    async navigateToTextEntryDialog() {
        await this.appMenu.waitForDisplayed({ timeout: 10000 });
        await this.appMenu.click();
        
        await this.alertDialogsMenu.waitForDisplayed({ timeout: 5000 });
        await this.alertDialogsMenu.click();
        
        await this.textEntryDialogMenu.waitForDisplayed({ timeout: 5000 });
        await this.textEntryDialogMenu.click();
    }
    
    async fillCredentials(username, password) {
        await this.nameField.waitForDisplayed({ timeout: 5000 });
        await this.nameField.setValue(username);
        console.log(`Entered username: ${username}`);
        
        // Enter password
        await this.passwordField.setValue(password);
        console.log(`Entered password: ${password}`);
    }
    
    async getNameValue() {
        await this.nameField.waitForDisplayed({ timeout: 5000 });
        return await this.nameField.getText();
    }
    
    async getPasswordValue() {
        await this.passwordField.waitForDisplayed({ timeout: 5000 });
        const value = await this.passwordField.getAttribute('text');
        return value || await this.passwordField.getText();
    }
    
    async clickOk() {
        await this.okButton.waitForDisplayed({ timeout: 5000 });
        await this.okButton.click();
    }
}

module.exports = new AlertDialogPage();
