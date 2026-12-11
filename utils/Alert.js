class Alert
{
    static async accept()
    {   
        this.page.once('dialog', dialog=>{
            logger.info(`Clicking on Alert Popup OK Button`);
           await dialog.accept();
        }); 
    }

    static async dismiss()
    {
        this.page.once('dialog', dialog=>{
            logger.info(`Clicking on Alert Popup Cancel Button`);

           await dialog.dimiss();
        }); 
    }

    static async message()
    {
        this.page.once('dialog', dialog=>{
            logger.info(`Capturing on Alert Popup Message`);

          const message = await dialog.message();
           console.log(message);
        }); 
    }

    static async enterTextInAlertPopup(value)
    {
        this.page.once('dialog', dialog=>{
            logger.info(`Entering Text in Alert Popup`);
           await dialog.accept(value);
        }); 
    }

}