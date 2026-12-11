import logger from '../utils/logger.js';

export default class BasePage
{
    constructor(page)
    {
        this.page = page;
    }

    async click(locator)
    {
        logger.info(`Clicking on ${locator}`);
        await locator.click();
    }

    async doubleClick(locator)
    {
        logger.info(`Double Clicking on ${locator}`);
        await locator.dblClick();
    }

    async rightClick(locator)
    {
        logger.info(`Right Clicking on ${locator}`);
        await locator.click({button : 'right'});
    }

    /*
        Mouser Hover on Element without click
    */
    async hover(locator)
    {   
        logger.info(`Mouse Hover on ${locator}`);
       await locator.hover();
    }

    /*
        Drag Element from Source Location and Drop to target Location
    */

    async dragAndDrop(sourceLocator, targetLocator)
    {   
        logger.info(`Draging Element from ${sourceLocator} and Dropping Element on ${targetLocator}`);
        await sourceLocator.dragTo(targetLocator);
    }

    async clear(locator)
    {
        logger.info(`Clear ${locator} text box value `);
        await locator.clear();
    }

    async title()
    {
        return this.page.title();
    }

    async url()
    {
        return this.page.url();
    }

    /*
        Enter Test in Text box and it append text
        - it will add new text at the end (Append Text)
        RahulAmol
    */
    async type(locator, value)
    {   
        logger.info(`Entering Value in ${locator} and value is ${value}`);
        await locator.type(value);
    }

    /*
        fill() used to enter Text in textbox
        fill() first clear text and it enter new text.
    */

    async fill(locator, value)
    {
        logger.info(`Entering Value in ${locator} and value is ${value}`);
        await locator.fill(value);
    }

    /*
        textContent() used to capture Web Page Visible Text and hidden Text
    */

    async textContent(locator)
    {
        return await locator.textContent();
    }

    /*
        innerText() used to capture Web Page Visible Text
    */
   
    async innerText(locator)
    {
        return await locator.innerText();
    }

     /*
        inputValue() used to capture Text Box Text
    */
   
    async inputValue(locator)
    {
        return await locator.inputValue();
    }   

     /*
        getAttribute() used to capture HTML DOM Structure values
    */
   
    async getAttribute(locator, keyname)
    {
        return await locator.getAttribute(keyname);
    }


    async selectOption(locator, value)
    {
        logger.info(`Selecting ${locator} Dropdown ${value}`);
        await locator.selectOption({label : value});
    }

    async selectOptionUsingIndex(locator, indexPosition)
    {
        logger.info(`Selecting ${locator} Dropdown ${indexPosition}`);
        await locator.selectOption({index : indexPosition});
    }

    async selectOptionUsingValue(locator, valueAttribute)
    {
        logger.info(`Selecting ${locator} Dropdown ${valueAttribute}`);
        await locator.selectOption({value : valueAttribute});
    }

    async handleDropdown(dropdownallValuesLocator, expectedValue)
    {   
        await dropdownallValuesLocator.filter({hasText : expectedValue}).click();
    }



    //SOLID
    
    //Single Responsibility Principle (SRP)
    //Open for extension but Closed for Modification

    //Don't Repeat Yourself (DRY)

    //Keep it Simple, Stupid (KISS)
}