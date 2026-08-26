require('dotenv').config();

describe('Mobile App - Login', () => {

    it('should login successfully', async () => {

        await browser.pause(10000);

        // 1. Sign In button on welcome screen
        const signIn = $('id:org.stocktwits.android.activity:id/signInHit');

        await signIn.waitForDisplayed({ timeout: 20000 });
        await signIn.waitForEnabled({ timeout: 20000 });

        console.log('Sign In displayed:', await signIn.isDisplayed());
        console.log('Sign In enabled:', await signIn.isEnabled());

        await signIn.click();

        // 2. Wait for Login screen
        const username = $('id:org.stocktwits.android.activity:id/userName');

        await username.waitForDisplayed({ timeout: 20000 });

        console.log('Login screen displayed');

        // 3. Enter username
        await username.setValue(process.env.STOCKTWITS_USERNAME);

        // 4. Enter password
        const password = $('id:org.stocktwits.android.activity:id/password');

        await password.waitForDisplayed({ timeout: 10000 });
        await password.setValue(process.env.STOCKTWITS_PASSWORD);

        // 5. Remember Me
        const rememberMe = $('id:org.stocktwits.android.activity:id/rememberMe');

        await rememberMe.waitForDisplayed({ timeout: 10000 });
        await rememberMe.click();

        // 6. Login
        const login = $('id:org.stocktwits.android.activity:id/login');

        await login.waitForDisplayed({ timeout: 10000 });
        await login.waitForEnabled({ timeout: 10000 });

        await login.click();

        // 7. Wait for login/navigation to complete
        await browser.pause(5000);

        console.log(
            'Current Activity:',
            await driver.execute('mobile: getCurrentActivity')
        );

        console.log('Login completed');
    });
});