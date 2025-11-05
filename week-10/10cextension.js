// Import the 'fs' (File System) module
const fs = require('fs');

// Define the file name
const fileName = 'src.txt';

// Read the file content
fs.readFile(fileName, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }
  console.log('Contents of src.txt:');
  console.log(data);
});
