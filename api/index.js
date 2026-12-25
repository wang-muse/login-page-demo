const fs = require('fs');
const path = require('path');
const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'demo1234';
module.exports = (req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/login')) {
    let body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      const { email, password } = JSON.parse(body || '{}');
      const ok = email === DEMO_EMAIL && password === DEMO_PASSWORD;
      res.statusCode = ok ? 200 : 401;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(ok ? { message: 'Welcome back!' } : { message: 'Invalid email or password.' }));
    });
    return;
  }
  res.setHeader('Content-Type', 'text/html');
  res.end(fs.readFileSync(path.join(process.cwd(), 'public', 'index.html')));
};
