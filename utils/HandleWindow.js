export default class HandleWindow
{
    static async getNewWindow(locator)
    {
        logger.info(`Swiching to new Window`);
       const newPage =  await Promise.all([
            this.page.waitForEvent('page'),
            locator.click()
        ]) ; 

        await newPage.waitForLoadState();

        return newPage;
    }

    static async getNewPageByTitle(locator, expectedTitle)
    {
        logger.info("Capturing all pages.")
        const allPages = await this.page.context().pages();

        //3 TAB
        for(const newpage of allPages)
        {

            const actualTitle = await newpage.title();

            if(actualTitle == expectedTitle)
            {
                logger.info("Switching to new page")
                return newpage;
            }
        }

        throw new Error("Window Title is Not Matched.");

    }

}