module.exports = (req, res) => {
  if (req.method !== 'POST') { res.statusCode = 405; return res.end('Method not allowed'); }
  let body = req.body;
  const done = () => {
    const { email, password } = typeof body === 'string' ? JSON.parse(body || '{}') : (body || {});
    const ok = email === 'demo@example.com' && password === 'demo1234';
    res.statusCode = ok ? 200 : 401;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(ok ? { message: 'Welcome back!' } : { message: 'Invalid email or password.' }));
  };
  if (body) return done();
  let raw = ''; req.on('data', c => raw += c); req.on('end', () => { body = raw; done(); });
};
