# Simple Node.js Backend

A super simple Node.js backend that returns JSON responses without using any external libraries.

## Features

- Pure Node.js (no external dependencies)
- JSON responses
- CORS enabled
- Multiple endpoints
- Error handling
- Graceful shutdown

## Endpoints

- `GET /` - Welcome message with available endpoints
- `GET /users` - Returns a list of sample users
- `GET /health` - Health check with server status
- `POST /echo` - Echoes back the request body

## Running the Server

```bash
node server.js
```

The server will start on `http://localhost:3000` by default. You can change the port by setting the `PORT` environment variable:

```bash
PORT=8080 node server.js
```

## Example Requests

### Get welcome message
```bash
curl http://localhost:3000/
```

### Get users
```bash
curl http://localhost:3000/users
```

### Health check
```bash
curl http://localhost:3000/health
```

### Echo endpoint
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello World", "data": [1, 2, 3]}'
```

## Response Format

All responses are in JSON format with appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (invalid JSON)
- `404` - Not Found

The server includes proper CORS headers for cross-origin requests.
