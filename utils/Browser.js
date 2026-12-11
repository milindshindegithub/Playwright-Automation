export default class Browser
{   
    constructor(page)
    {
        this.page = page;
    }

    async goto(url)
    {   
        await this.page.goto(url);
    }

    async goForward()
    {
        await this.page.goForward();
    }

    async goBack()
    {
        await this.page.goBack();
    }

    async reload()
    {
        await this.page.reload();
    }

    async close()
    {
        await this.page.close();
    }


}

