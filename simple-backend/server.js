const http = require('http');
const url = require('url');

// Create a simple HTTP server
const server = http.createServer((req, res) => {
  // Parse the URL
  const parsedUrl = url.parse(req.url, true);
  const path = parsedUrl.pathname;
  const method = req.method;

  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');

  // Handle OPTIONS request for CORS
  if (method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Route handling
  if (path === '/' && method === 'GET') {
    // Root endpoint
    const response = {
      message: 'Welcome to the simple Node.js backend!',
      timestamp: new Date().toISOString(),
      endpoints: [
        'GET /',
        'GET /users',
        'GET /health',
        'POST /echo'
      ]
    };
    res.writeHead(200);
    res.end(JSON.stringify(response, null, 2));

  } else if (path === '/users' && method === 'GET') {
    // Users endpoint
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
    ];
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.writeHead(200);
    res.end(JSON.stringify({ users }, null, 2));

  } else if (path === '/health' && method === 'GET') {
    // Health check endpoint
    const health = {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      memory: process.memoryUsage()
    };
    res.writeHead(200);
    res.end(JSON.stringify(health, null, 2));

  } else if (path === '/echo' && method === 'POST') {
    // Echo endpoint - returns the request body
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        const parsedBody = JSON.parse(body);
        const response = {
          message: 'Echo response',
          receivedData: parsedBody,
          timestamp: new Date().toISOString()
        };
        res.writeHead(200);
        res.end(JSON.stringify(response, null, 2));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'Invalid JSON' }, null, 2));
      }
    });

  } else {
    // 404 Not Found
    const notFound = {
      error: 'Not Found',
      message: `The endpoint ${path} does not exist`,
      timestamp: new Date().toISOString()
    };
    res.writeHead(404);
    res.end(JSON.stringify(notFound, null, 2));
  }
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('  GET  / - Welcome message');
  console.log('  GET  /users - List of users');
  console.log('  GET  /health - Health check');
  console.log('  POST /echo - Echo request body');
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
