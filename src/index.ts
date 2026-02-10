import path from 'path';
import fs from 'fs';

const file = process.argv(2);
if (!file) {
  console.error('Please provide a file path as an argument.');
  process.exit(1);
}
const filePath = path.resolve(file);


