const path = require('path');
const express = require('express');

const APP_ID = '35kw85F19Xqon6qYoPz68';
const DIST = path.join(__dirname, '..', 'dist');
const app = express();
app.use(express.json({ limit: '10kb' }));

const relay = async (res, url, options) => {
    try {
        const r = await fetch(url, options);
        const text = await r.text();
        res.status(r.status).set('Cache-Control', 'no-store').type('application/json').send(text);
    } catch (e) {
        res.status(502).json({ error: 'Could not reach Deriv' });
    }
};

app.post('/api/oauth/token', (req, res) => {
    const { code, code_verifier, redirect_uri } = req.body || {};
    if (!code || !code_verifier || !redirect_uri) {
        return res.status(400).json({ error: 'Missing parameters' });
    }
    return relay(res, 'https://auth.deriv.com/oauth2/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'authorization_code',
            client_id: APP_ID,
            code,
            code_verifier,
            redirect_uri,
        }),
    });
});

app.get('/api/oauth/accounts', (req, res) =>
    relay(res, 'https://api.derivws.com/trading/v1/options/accounts', {
        headers: { Authorization: req.get('authorization') || '', 'Deriv-App-ID': APP_ID },
    })
);

app.use(express.static(DIST));
app.use((req, res) => res.sendFile(path.join(DIST, 'index.html')));

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Listening on ${port}`));
