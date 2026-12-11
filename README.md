# Selenium Assignment

## Website

https://the-internet.herokuapp.com/dynamic_controls

## Technologies Used

- JavaScript
- Selenium WebDriver
- Node.js
- Google Chrome

## Test Cases

### Test 1: Remove Checkbox

- Click Remove button.
- Verify "It's gone!" message.
- Verify checkbox is removed from the page.

### Test 2: Enable Text Field

- Verify text field is initially disabled.
- Click Enable button.
- Wait until the field is enabled.
- Enter name.
- Verify entered name and "It's enabled!" message.

## How to Run

Install dependencies:

npm install

Run Test 1:

node test1-remove-checkbox.js

Run Test 2:

node test2-enable-field.js

## Test Results

Both tests passed successfully.

## Test Execution Screenshot

Both Selenium tests passed successfully.

![Test Results](selenium-test-results.png)
