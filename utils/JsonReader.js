import path from 'path';
import fs from 'fs';
import { json } from 'stream/consumers';
import {logger} from './logger.js'


export default class JsonReader
{
    static readJson(jsonFileName)
    {   
        logger.info(`Reading Test Data ${filename} file`);
        const file = path.join(__dirname, `../testdata/${jsonFileName}.json`);

        const jsonRawData = fs.readFileSync(file);
        
        logger.info(`Converting file into JSON Format`);

        return JSON.parse(jsonRawData);
    }
}