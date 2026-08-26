exports.config = {
    hostname: '127.0.0.1',
    port: 4723,
    path: '/',

    framework: 'mocha',

    specs: ['./test/**/*.js'],

    capabilities: [{
        platformName: 'Android',
        'appium:automationName': 'UiAutomator2',
        'appium:deviceName': 'emulator-5554',
        'appium:appPackage': 'org.stocktwits.android.activity',
        'appium:appActivity': 'org.stocktwits.android.activity.StocktwitsLauncher'
    }],

    mochaOpts: {
        timeout: 60000
    },

     reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
            },
        ],
    ],

    afterTest: async function (test, context, { error }) {
    if (error) {
        await browser.takeScreenshot();
    }
},
};