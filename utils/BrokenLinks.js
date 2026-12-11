export default class BrokenLinks
{
    static async findBrokenLinks()
    {
        logger.info("Finding broken Links in application");
        const allLinks = await this.page.locator("//a");

        for(const link of allLinks)
        {
            const url = await link.getAttribute("href");

            const response = this.request.get(url);

            const status = response.status();

            if(status >=400 )
            {
                console.log(`Link is invalid ${url}`);
            }
            else
            {
                console.log(`Link is valid ${url}`);
            }
        }
    }
    

}