// const express = require('express');
// const jwt = require('jsonwebtoken');
// const router = express.Router();

// router.post('/login', (req, res) => {
//   const { email, password } = req.body || {};

//   if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
//     return res.status(401).json({ error: 'Wrong email or password' });
//   }

//   const token = jwt.sign({ role: 'admin' }, process.env.ADMIN_JWT_SECRET, { expiresIn: '7d' });
//   res.json({ token });
// });

// module.exports = router;

const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const router = express.Router();

// compares two texts without leaking timing information
const same = (a = '', b = '') => {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// tiny brute-force guard: 10 tries per 15 minutes per IP
const tries = new Map();
const WINDOW = 15 * 60 * 1000;
const MAX_TRIES = 10;

router.post('/login', (req, res) => {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_JWT_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !ADMIN_JWT_SECRET) {
    return res.status(500).json({ error: 'Admin login is not set up in the backend .env file' });
  }

  const now = Date.now();
  const rec = tries.get(req.ip) || { n: 0, start: now };
  if (now - rec.start > WINDOW) { rec.n = 0; rec.start = now; }
  if (rec.n >= MAX_TRIES) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });

  const { email, password } = req.body || {};
  if (!same(email, ADMIN_EMAIL) || !same(password, ADMIN_PASSWORD)) {
    rec.n += 1;
    tries.set(req.ip, rec);
    return res.status(401).json({ error: 'Wrong email or password' });
  }

  tries.delete(req.ip);
  const token = jwt.sign({ role: 'admin' }, ADMIN_JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
});

module.exports = router;