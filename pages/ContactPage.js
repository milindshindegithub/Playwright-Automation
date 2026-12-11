import  BasePage from './BasePage.js';

export default class ContactPage extends BasePage
{   

    constructor(page)
    {
        super(page);

        this.contactLink = page.getByRole('link', {name : 'Contacts'});

        this.createButton = page.getByRole('button', {name : 'Create'});

        this.firstName = page.locator("input[name='first_name']");

        this.lastName = page.locator("input[name='last_name']");

        this.email = page.locator("//label[text()='Email']/following-sibling::div/descendant::input[@name='value']");

        this.saveButton = page.getByRole('button', {name : 'Save'});
    }

    async clickOnContactLink()
    {
        await this.click(this.contactLink);
    }

    async clickOnCreateButton()
    {
        await this.click(this.createButton);
    }

    async enterFirstName(firstName)
    {
        await this.fill(this.firstName, firstName);
    }

    async enterLastName(lastName)
    {
        await this.fill(this.lastName, lastName);
    }

    async enterEmail(email)
    {
        await this.fill(this.email, email);
    }

    async clickOnSaveButton()
    {
        await this.click(this.saveButton);
    }

}