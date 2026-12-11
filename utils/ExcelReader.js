import XLSX from 'xlsx';
import path from 'path';
import logger from './logger.js';


/*
    npm install xlsx
*/
export default class ExcelReader
{

    static readExcel(fileName, sheetName)
    {
        const filePath = path.join(__dirname, `../testdata/${fileName}.xlsx`);

        logger.info(`Load all Workbook`);

        const workbook = XLSX.readFile(filePath);

        logger.info(`Load Specific Sheet`);

        const sheet = workbook.Sheets[sheetName];

        logger.info(`Converting Excel sheet Test Data into JSON format`);

        return XLSX.utils.sheet_to_json(sheet);
    }

}