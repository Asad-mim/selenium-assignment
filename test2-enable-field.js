
const { Builder, By, until } = require('selenium-webdriver');

async function enableTextFieldTest() {
    const driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://the-internet.herokuapp.com/dynamic_controls');

        // Locate the text field
        const textField = await driver.findElement(By.css('#input-example input'));

        // Verify that the field is disabled
        const isDisabled = await textField.isEnabled();

        if (isDisabled) {
            throw new Error('Text field is not disabled initially!');
        }

        console.log('Text field is initially disabled.');

        // Click Enable button
        const enableButton = await driver.findElement(
            By.xpath("//button[text()='Enable']")
        );

        await enableButton.click();

        // Wait until text field becomes enabled
        await driver.wait(
            until.elementIsEnabled(textField),
            10000
        );

        // Enter your name
        const name = 'Asad';

        await textField.sendKeys(name);

        // Verify entered name
        const enteredName = await textField.getAttribute('value');

        if (enteredName !== name) {
            throw new Error('Name verification failed!');
        }

        // Verify success message
        const message = await driver.wait(
            until.elementLocated(By.id('message')),
            10000
        );

        await driver.wait(
            until.elementTextIs(message, "It's enabled!"),
            10000
        );

        console.log("Test 2 Passed: Text field enabled and name verified!");

    } catch (error) {
        console.log("Test 2 Failed:", error.message);

    } finally {
        await driver.quit();
    }
}

enableTextFieldTest();
