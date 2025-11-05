// Import the 'fs' (File System) module
const fs = require('fs');

// Define the file name and content
const fileName = 'src.txt';
const content = '(HTML, CSS, Javascript, Typescript, MongoDB, Express.js, React.js, Node.js)';

// Use fs.writeFile to create and write to the file
fs.writeFile(fileName, content, (err) => {
  if (err) {
    console.error('Error writing file:', err);
    return;
  }
  console.log(`File "${fileName}" has been created successfully with the given content.`);
});
