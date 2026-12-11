export default class Frames
{
    static async getFrameById(frameId)
    {
        logger.info(`Getting frame by ${frameId}`);
       return await this.page.frameLocator(frameId);
    }

    static async getFrameByName(frameName)
    {
        logger.info(`Getting frame by ${frameName}`);
        return await this.page.frame({name : frameName});
    }

    static async getFrameByUrl(frameUrl)
    {
        logger.info(`Getting frame by ${frameUrl}`);

        return await this.page.frame({URL : frameUrl});
    }

    static async getAllFrames()
    {
        logger.info(`Getting All frames`);
        return this.page.frames();
    }

}