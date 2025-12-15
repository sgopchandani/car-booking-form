#!/usr/bin/env node

/**
 * Simple local development server for testing
 * Simulates Vercel's serverless functions locally
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

// Load environment variables from .env file
const envPath = path.join(__dirname, '.env');
const env = {};
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^([^#=]+)=(.+)$/);
    if (match) {
      env[match[1].trim()] = match[2].trim();
    }
  });
  Object.assign(process.env, env);
  console.log('✓ Loaded environment variables from .env');
}

const PORT = 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
};

// Import API handlers
const handlers = {
  '/api/unavailable-days': require('./api/unavailable-days.js').default,
  '/api/create-booking': require('./api/create-booking.js').default,
  '/api/webhook': require('./api/webhook.js').default,
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Handle API endpoints
  if (pathname.startsWith('/api/')) {
    const handler = handlers[pathname];
    if (handler) {
      // Collect request body
      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });
      req.on('end', async () => {
        // Create Vercel-like request object
        const mockReq = {
          method: req.method,
          query: parsedUrl.query,
          body: body ? JSON.parse(body) : {},
        };

        // Create Vercel-like response object
        const mockRes = {
          statusCode: 200,
          headers: {},
          setHeader(key, value) {
            this.headers[key] = value;
          },
          status(code) {
            this.statusCode = code;
            return this;
          },
          json(data) {
            res.writeHead(this.statusCode, {
              'Content-Type': 'application/json',
              ...this.headers,
            });
            res.end(JSON.stringify(data));
          },
          end() {
            res.writeHead(this.statusCode, this.headers);
            res.end();
          },
        };

        try {
          await handler(mockReq, mockRes);
        } catch (error) {
          console.error('API Error:', error);
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: error.message }));
        }
      });
      return;
    }
  }

  // Serve static files
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.join(__dirname, filePath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404);
        res.end('404 Not Found');
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + err.code);
      }
    } else {
      const extname = path.extname(filePath);
      const contentType = mimeTypes[extname] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('🚀 Local development server running!');
  console.log('');
  console.log(`   Local:    http://localhost:${PORT}`);
  console.log('');
  console.log('📝 Environment variables loaded:');
  console.log(`   HENDRA_TOKEN: ${process.env.HENDRA_TOKEN ? '✓ Set' : '✗ Not set'}`);
  console.log(`   WOOLLOONGABBA_TOKEN: ${process.env.WOOLLOONGABBA_TOKEN ? '✓ Set' : '✗ Not set'}`);
  console.log(`   ZAPIER_WEBHOOK_URL: ${process.env.ZAPIER_WEBHOOK_URL ? '✓ Set' : '✗ Not set (optional)'}`);
  console.log('');
  console.log('Press Ctrl+C to stop');
  console.log('');
});
