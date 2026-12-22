const express = require('express');
const os = require('os');
const app = express();
const PORT = process.env.PORT || 3000;

const appName = process.env.APP_NAME || 'Kubernetes Practice App';
const environment = process.env.APP_ENV || 'development';
const message = process.env.APP_MESSAGE || 'Hello from Node.js running in Kubernetes!';
const secretMessage = process.env.SECRET_MESSAGE || 'No secret configured';

function page(title, body) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><style>
body{font-family:Arial,sans-serif;max-width:760px;margin:60px auto;padding:0 20px;background:#f5f7fb;color:#202938}
main{background:white;padding:28px;border-radius:12px;box-shadow:0 3px 18px #0001}a{margin-right:18px;color:#155eef}
code{background:#eef2ff;padding:3px 6px;border-radius:4px}.info{padding:12px;background:#f0f5ff;border-radius:8px;line-height:1.8}
</style></head><body><main><nav><a href="/page1">Page 1</a><a href="/page2">Page 2</a></nav>${body}</main></body></html>`;
}

app.get('/', (_req, res) => res.redirect('/page1'));
app.get('/page1', (_req, res) => res.send(page('Page 1', `
  <h1>Page 1 — Frontend</h1><p>${message}</p>
  <div class="info"><b>App:</b> ${appName}<br><b>Environment:</b> ${environment}<br><b>Pod / Hostname:</b> <code>${os.hostname()}</code></div>
  <p>This page is served from <code>/page1</code>.</p><p><a href="/page2">Go to Page 2 →</a></p>`)));
app.get('/page2', (_req, res) => res.send(page('Page 2', `
  <h1>Page 2 — Backend</h1><p>This is the second route of the same Node.js application.</p>
  <div class="info"><b>Pod / Hostname:</b> <code>${os.hostname()}</code><br><b>Environment:</b> ${environment}<br><b>Secret test value:</b> ${secretMessage}</div>
  <p>This page is served from <code>/page2</code>.</p><p><a href="/page1">← Go to Page 1</a></p>`)));
app.get('/health', (_req, res) => res.status(200).send('ok'));
app.get('/ready', (_req, res) => res.status(200).send('ready'));
app.get('/api/info', (_req, res) => res.json({ app: appName, environment, hostname: os.hostname() }));
app.listen(PORT, '0.0.0.0', () => console.log(`${appName} listening on ${PORT}`));
