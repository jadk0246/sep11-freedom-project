
//Result Size: 945 x 860

// Import the HTTP module
const http = require('http');
const  fs = require('fs');
const path = require('path');


const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
};
// Create a server object
const server = http.createServer((req, res) => {
  // Set the response HTTP header with HTTP status and Content type
  
  const file = req.url === '/' ? '/index.html' : req.url; 
  const filePath = path.join(__dirname, 'public', file);
  // Send the response body as 'Hello, World!'
  
   fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not found');
    }
    const type = types[path.extname(filePath)] || 'text/plain';
    res.writeHead(200, { 'Content-Type': type });
    res.end(content);
    });
});

// Define the port to listen on const PORT = 3000;
const PORT = 3000;
// Start the server and listen on the specified port
server.listen(PORT, 'localhost', () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

