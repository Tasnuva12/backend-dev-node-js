import { read } from 'fs';
import { readFile, writeFile, appendFile } from 'fs/promises';
import path from 'path';
import { json } from 'stream/consumers';

async function readSONFile() {
  const userJsonFilePath = path.join(process.cwd(),'data','users.json') 
  console.log('Filepath:',userJsonFilePath)
  const data = await readFile(userJsonFilePath,'utf-8')
  console.log(data)
  const parsedData =JSON.parse(data)
  console.log("Parsed Data:")
  console.log(parsedData)
}


readSONFile()