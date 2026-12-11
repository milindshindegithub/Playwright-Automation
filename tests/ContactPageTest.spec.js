import {test, expect} from '../fixture/GlobalFixture.js';
import FakerUtils from '../utils/FakerUtils.js';
import logger  from '../utils/logger.js';


test.beforeEach("Precondition", async ({page})=>{
    await page.goto("/");
});

test("@e2e @Regression Verify User is on Contact Page", async ({page, contactPage}) =>{

    logger.info("Executing Verify User is on Contact Page Test Cases ");

    await contactPage.clickOnContactLink();

    await expect(page.url()).toContain("contacts");

});

test("@e2e @Regression @Sanity create new contact", async ({page, contactPage})=>{

        logger.info("Create new User is on Contact Page Test Cases ");

        await contactPage.clickOnContactLink();

        await contactPage.clickOnCreateButton();

        await contactPage.enterFirstName(FakerUtils.getFirstName());

        await contactPage.enterLastName(FakerUtils.getLastName());

        await contactPage.enterEmail(FakerUtils.getEmail());

        await contactPage.clickOnSaveButton();


})