// TradeNest server. Needs Node 18+. No packages to install.
// Run: DERIV_APP_ID=yourId REDIRECT_URI=https://yoursite.com/ node server.js
const http = require('http');
const fs = require('fs');
const path = require('path');

const APP_ID = process.env.DERIV_APP_ID || '';
const REDIRECT_URI = process.env.REDIRECT_URI || 'http://localhost:3000/';
const PORT = process.env.PORT || 3000;
const API = 'https://api.derivws.com/trading/v1/options';

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 10000) req.destroy(); });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

async function relay(res, url, options) {
  const r = await fetch(url, options);
  send(res, r.status, await r.text());
}

http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    const auth = { Authorization: req.headers.authorization || '', 'Deriv-App-ID': APP_ID };

    if (pathname === '/config') {
      return send(res, 200, JSON.stringify({ appId: APP_ID, redirectUri: REDIRECT_URI }));
    }
    if (pathname === '/api/token' && req.method === 'POST') {
      const { code, verifier } = JSON.parse(await readBody(req));
      return relay(res, 'https://auth.deriv.com/oauth2/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          grant_type: 'authorization_code', client_id: APP_ID, code,
          code_verifier: verifier, redirect_uri: REDIRECT_URI
        })
      });
    }
    if (pathname === '/api/accounts') {
      return relay(res, `${API}/accounts`, { headers: auth });
    }
    const otp = pathname.match(/^\/api\/otp\/([A-Za-z0-9]+)$/);
    if (otp && req.method === 'POST') {
      return relay(res, `${API}/accounts/${otp[1]}/otp`, { method: 'POST', headers: auth });
    }
    if (pathname === '/' || pathname === '/index.html') {
      return send(res, 200, fs.readFileSync(path.join(__dirname, 'index.html')), 'text/html; charset=utf-8');
    }
    send(res, 404, '{"error":"not found"}');
  } catch (e) {
    console.error(e.message);
    send(res, 500, '{"error":"server error"}');
  }
}).listen(PORT, () => console.log(`TradeNest running on port ${PORT}`));
