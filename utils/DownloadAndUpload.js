export default class DownloadAndUpload
{
    
   static async setInputFiles(locator, filePath)
    {
        logger.info(`Uploading file on ${locator}`);
        await locator.setInputFiles(filePath);
    }

   static async downloadFile(locator)
    {
        logger.info(`Downloading File.`);
       const [download] =  await Promise.all([
            this.page.waitForEvent('download'),
             locator.click()
        ]);

        const fileName = download.suggestedFilename();

        await download.saveAs(`../download/${fileName}`);
    }

}