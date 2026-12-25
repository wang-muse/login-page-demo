const http = require('http');
const fs = require('fs');
const path = require('path');
const port = process.env.PORT || 3000;
// Demo account only — replace with a real user database and hashed passwords.
const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'demo1234';
const page = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));
http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/login') {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      const { email, password } = JSON.parse(body || '{}');
      const ok = email === DEMO_EMAIL && password === DEMO_PASSWORD;
      res.writeHead(ok ? 200 : 401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(ok ? { message: 'Welcome back!' } : { message: 'Invalid email or password.' }));
    });
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(page);
}).listen(port, () => console.log('Listening on ' + port));
