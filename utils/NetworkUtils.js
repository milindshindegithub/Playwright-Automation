export default class NetworkUtils
{
        //Network Interception concept

    static async blockRequest(url)
    {
        logger.info(`Blocking the request ${url}`);
        await this.page.route(url, route =>{
            route.abort();
        });
    }

    static async continueRequest(url)
    {
        logger.info(`Sending Same Request with Server ${url}`);
        await this.page.route(url, route =>{
            route.continue();
        });
    }

   static async continuRequestWithUpdatedPayload(url, updatedPayload)
    {
        logger.info(`Sending Updated Payload to server ${url} and payload is ${updatedPayload}`);

        await this.page.route(url, route=>{

            const request = route.request();
            const requestPayload =  request.postData();

            route.continue({data : updatedPayload});
        });
    }

  static  async mockResponse(url, mockPayload)
    {
        logger.info(`Sending Mock Response to browser ${url} with Mock Payload ${mockPayload}`);

        await this.page.route(url, route =>{

            route.fulfill({

                contentType : 'application/json',
                body : JSON.stringify(mockPayload)
            });

        });
    };

    static async mockPartialResponse(url, keyName, updatedValue)
    {
        logger.info(`Sending Partail Mock Response to browser ${url} and updated key name is ${keyName} and ${updatedValue}`);
        await this.page.route(url, route=>{

            const response = route.fetch();

            const responsePayload = response.json();

            responsePayload.keyName = updatedValue;

            route.fulfill({
                contentType : 'application/json',
                body : JSON.stringify(responsePayload)
            })
        
        });
    }

}