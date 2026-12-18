const { createHmac } = require('node:crypto');
const { isIP } = require('node:net');

// The address never leaves the host. Do not cache the decision across visitors.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.statusCode = 204;
  const config = (process.env.SCRUNCH_EXCLUDED_NETWORKS || '').trim();
  if (req.method !== 'GET' || !/^[a-f0-9]{64}(:[a-f0-9]{64})*$/.test(config)) return res.end();
  const [key, ...excluded] = config.split(':');
  const ip = (req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '')
    .split(',')[0].trim().replace(/^::ffff:(?=\d+\.)/i, '');
  if (!isIP(ip)) return res.end();
  const address = isIP(ip) === 6 ? new URL('http://[' + ip + ']').hostname.slice(1, -1) : ip;
  const sign = value => createHmac('sha256', Buffer.from(key, 'hex')).update(value).digest('hex');
  const digest = sign(address);
  // First-party provisioning only, before any exclusions have been configured.
  if (!excluded.length) {
    if (req.headers['x-scrunch-setup'] !== sign('setup')) return res.end();
    res.statusCode = 200;
    return res.end(digest);
  }
  if (excluded.includes(digest)) return res.end();
  res.statusCode = 200;
  res.end('enabled');
};
