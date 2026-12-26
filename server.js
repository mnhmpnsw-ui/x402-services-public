// This address has moved. Every request is sent on, unchanged, to the server that sells the two services today.
// Nothing is sold, stored or signed here. No dependencies, no settings, no secrets.
'use strict';
const http = require('http');
const TO = 'https://saos-scan-door.onrender.com', PAY_TO = '0x46B2B44bFC8c885682A8dB05160d13E08d158cf7';
const OPEN = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Expose-Headers': 'location', 'Cache-Control': 'no-store' };

const server = http.createServer((req, res) => {
  const path = req.url.startsWith('/') ? req.url : '/', to = TO + path;      // the host is fixed: a strange request cannot change it
  if (req.method === 'OPTIONS') { res.writeHead(204, { ...OPEN, 'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type, x-payment, payment-signature' }); return res.end(); }
  const health = /^\/health(\?|$)/.test(path), body = JSON.stringify({ moved: true, to: health ? TO : to, payTo: PAY_TO, note: 'This address has moved. Nothing can be paid here; ask the new address.' }, null, 1);
  res.writeHead(health ? 200 : 308, { ...OPEN, 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body), ...(health ? {} : { Location: to }) });
  res.end(req.method === 'HEAD' ? undefined : body);                          // 308: the same method and the same body go to the new address
});
if (require.main === module) server.listen(process.env.PORT || 3000);
module.exports = { server, TO, PAY_TO };
