// const jwt = require('jsonwebtoken');

// module.exports = function auth(req, res, next) {
//   const header = req.headers.authorization || '';
//   const token = header.startsWith('Bearer ') ? header.slice(7) : null;

//   if (!token) return res.status(401).json({ error: 'No token' });

//   try {
//     req.admin = jwt.verify(token, process.env.JWT_SECRET);
//     next();
//   } catch (err) {
//     res.status(401).json({ error: 'Invalid or expired token' });
//   }
// };
const jwt = require('jsonwebtoken');

module.exports = function auth(req, res, next) {
  // TEMPORARY for local testing only. Remove the .env line before hosting.
  if (process.env.SKIP_AUTH === 'true') return next();

  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return res.status(401).json({ error: 'No token' });

  try {
    req.admin = jwt.verify(token, process.env.ADMIN_JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};