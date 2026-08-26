# Mobile App Automation

Android mobile application automation framework using **WebdriverIO + Appium + JavaScript + Mocha + Allure**.

## Tech Stack

* **WebdriverIO** – Test automation
* **Appium** – Mobile automation
* **JavaScript** – Programming language
* **Mocha** – Test framework
* **Allure** – Test reporting
* **dotenv** – Environment variables
* **Android Emulator/Device** – Test execution

## Project Structure

```text
mobile-app-automation/
├── test/
│   └── login.spec.js
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── wdio.conf.js
└── README.md
```

## Prerequisites

Install:

* Node.js & npm
* Java JDK
* Android Studio & Android SDK
* Android Emulator
* Appium

Verify:

```bash
node --version
npm --version
appium --version
adb devices
```

## Installation

Clone the repository and install dependencies:

```bash
git clone <repository-url>
cd mobile-app-automation
npm install
```

## Environment Variables

Create `.env` in the project root:

```env
STOCKTWITS_USERNAME=your_username
STOCKTWITS_PASSWORD=your_password
```

Load environment variables in `wdio.conf.js`:

```javascript
import 'dotenv/config';
```

**Never commit `.env` to GitHub.**

## Appium Setup

Start Appium:

```bash
appium
```

Default server:

```text
http://127.0.0.1:4723
```

Start an Android emulator and verify:

```bash
adb devices
```

## Test Coverage

Current automated login flow:

* Open application
* Click Sign In
* Verify login screen
* Enter username
* Enter password
* Select Remember Me
* Click Login
* Verify successful login/home screen

Example locators use Android resource IDs:

```javascript
$('id:org.stocktwits.android.activity:id/userName')
$('id:org.stocktwits.android.activity:id/password')
$('id:org.stocktwits.android.activity:id/login')
```

## Run Tests

```bash
npx wdio run wdio.conf.js
```

Or, if configured:

```bash
npm test
```

## Allure Reporting

Generate the report:

```bash
npm run report:generate
```

Open the report:

```bash
npm run report:open
```

Allure provides:

* Test status
* Execution duration
* Test steps
* Failure details
* Screenshots for failed tests

## Failure Screenshot

Failed tests can capture screenshots using the WebdriverIO hook:

```javascript
afterTest: async function (test, context, { error }) {
    if (error) {
        await browser.takeScreenshot();
    }
}
```

## Automation Flow

```text
Test Case
   ↓
WebdriverIO
   ↓
Appium
   ↓
Android Emulator/Device
   ↓
Mobile Application
   ↓
Allure Results
   ↓
Allure Report
```

## Git & Security

`.gitignore` should exclude:

```text
node_modules/
.env
allure-results/
allure-report/
screenshots/
logs/
```

Never commit:

* Passwords
* API keys
* Tokens
* `.env`

Use environment variables locally and GitHub Secrets for CI/CD.

## Future Enhancements

* Page Object Model
* More positive/negative scenarios
* Test data separation
* Reusable utilities
* Multiple environments
* GitHub Actions CI/CD
* Parallel device execution
* Video and advanced failure reporting

## Git Workflow

```bash
git checkout -b feature/mobile-automation
git add .
git commit -m "Add mobile app automation"
git push -u origin feature/mobile-automation
```

Create a Pull Request after pushing the branch.

## Author

**Shankar Das**
