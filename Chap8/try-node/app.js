import fs from 'fs/promises';

await fs.writeFile('text.txt', 'Hello World from file');
const readTxt = await fs.readFile('text.txt', 'utf-8');
console.log(readTxt);
