
const { Builder, By, until } = require('selenium-webdriver');

async function removeCheckboxTest() {
    const driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://the-internet.herokuapp.com/dynamic_controls');

        // Locate checkbox before removing it
        const checkbox = await driver.findElement(By.id('checkbox'));

        // Click Remove button
        const removeButton = await driver.findElement(
            By.xpath("//button[text()='Remove']")
        );

        await removeButton.click();

        // Wait for success message
        const message = await driver.wait(
            until.elementLocated(By.id('message')),
            10000
        );

        await driver.wait(
            until.elementTextIs(message, "It's gone!"),
            10000
        );

        // Verify checkbox is removed
        await driver.wait(
            until.stalenessOf(checkbox),
            10000
        );

        console.log("Test 1 Passed: Checkbox removed successfully!");

    } catch (error) {
        console.log("Test 1 Failed:", error.message);

    } finally {
        await driver.quit();
    }
}

removeCheckboxTest();
