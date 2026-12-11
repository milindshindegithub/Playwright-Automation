export default class Calendar
{
    static async handleCalendar(monthYearLocator, nextButtonLocator,expectedMonthYear, allDates, expectedDate)
    {
        logger.info("Handing Calendar.");
        while(true)
        {
            const actualMonthYear = monthYearLocator.textContent();

            if(actualMonthYear == expectedMonthYear)
            {
                await allDates.filter({hasText : expectedDate}).click();
            }
            else
            {
                await nextButtonLocator.click();
            }
        }
    }
    
}