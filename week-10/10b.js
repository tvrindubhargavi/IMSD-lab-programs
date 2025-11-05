// server.js
const http = require("http");

// Create a server
const server = http.createServer((req, res) => {
  // Set response headers
  res.writeHead(200, { "Content-Type": "application/json" });

  // Some data to send
  const data = {
    id: 1,
    name: "Node.js HTTP Transfer",
    message: "Hello from server!",
  };

  // Send JSON data
  res.end(JSON.stringify(data));
});

// Start the server
server.listen(4000, () => {
  console.log("Server running at http://localhost:4000/");
});
