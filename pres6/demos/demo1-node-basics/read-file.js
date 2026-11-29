// demos/demo1-node-basics/read-file.js
// Core modules: fs (file system) and path - no npm install needed
import { readFile } from 'node:fs/promises';
import path from 'node:path';

// import.meta.dirname = the folder of THIS file (the ES Modules version of __dirname)
// path.join builds a correct path on Windows, macOS and Linux
const filePath = path.join(import.meta.dirname, 'data.json');

const showTopics = async () => {
    try {
        const text = await readFile(filePath, 'utf8'); // non-blocking I/O
        const data = JSON.parse(text);
        console.log('3. Topics:', data.topics.join(', '));
    } catch (err) {
        console.error('Could not read the file:', err.message);
    }
};

console.log('1. Start reading the file...');
showTopics();
console.log('2. Not blocked - this line runs before the file is ready');
