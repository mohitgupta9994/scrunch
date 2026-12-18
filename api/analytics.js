const { createHmac } = require('node:crypto');
const { isIP } = require('node:net');

// The address never leaves the host. Do not cache the decision across visitors.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex');
  // Only a positive network match returns 204. A missing configuration
  // disables analytics without claiming a network match in the interface.
  res.statusCode = 200;
  const config = (process.env.SCRUNCH_EXCLUDED_NETWORKS || '').trim();
  if (req.method !== 'GET' || !/^[a-f0-9]{64}(:[a-f0-9]{64})+$/.test(config)) return res.end();
  const [key, ...excluded] = config.split(':');
  const ip = (req.headers['x-vercel-forwarded-for'] || req.headers['x-forwarded-for'] || '')
    .split(',')[0].trim().replace(/^::ffff:(?=\d+\.)/i, '');
  if (!isIP(ip)) return res.end();
  const address = isIP(ip) === 6 ? new URL('http://[' + ip + ']').hostname.slice(1, -1) : ip;
  const digest = createHmac('sha256', Buffer.from(key, 'hex')).update(address).digest('hex');
  if (excluded.includes(digest)) {
    res.statusCode = 204;
    return res.end();
  }
  res.end('enabled');
};
