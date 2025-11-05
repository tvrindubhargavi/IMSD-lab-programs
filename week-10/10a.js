// Import the built-in http module
const http = require("http");

// Create a server
const server = http.createServer((req, res) => {
  console.log("Request received"); // Server logs request

  // Set the response header
  res.writeHead(200, { "Content-Type": "text/html" });

  // Simulate some JavaScript workflow execution
  let message = "Hello from Node.js Web Server!";
  let workflowSteps = `
    <h2>JavaScript Workflow in Node.js</h2>
    <ol>
      <li>Client sends request (browser → server)</li>
      <li>Node.js receives the request</li>
      <li>Server runs JavaScript code</li>
      <li>Generates a response</li>
      <li>Sends response back to client</li>
    </ol>
  `;

  // Send back response
  res.end(`<h1>${message}</h1> ${workflowSteps}`);
});

// Start server on port 3000
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
