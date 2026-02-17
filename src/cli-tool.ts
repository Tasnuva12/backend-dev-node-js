import { read } from 'fs';
import { readFile, writeFile, appendFile } from 'fs/promises';
import path from 'path';

async function readSONFile() {
  const userJsonFilePath = path.join(process.cwd(),'data','users.json') 
  const data = await readFile(userJsonFilePath,'utf-8')
  console.log(data)
}


readSONFile()