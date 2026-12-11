import BasePage from './BasePage.js';
import logger from '../utils/logger.js';

export default class LoginPage extends BasePage
{
    constructor(page)
    {
        super(page);

        this.username = page.getByPlaceholder('Email');

        this.password = page.getByPlaceholder('Password');

        this.loginButton = page.locator("//div[text()='Login']");
    }

    async enterUsername(username)
    {
        logger.info(`Entering ${username} in username Text box`);
        await this.fill(this.username, username);
    }

    async enterPassword(password)
    {
        logger.info(`Entering ${password} in Password Text box`);
        await this.fill(this.password, password);
    }

    async clickOnLoginButton()
    {
        logger.info(`Clicking on Login button`);
        await this.click(this.loginButton);
    }

}