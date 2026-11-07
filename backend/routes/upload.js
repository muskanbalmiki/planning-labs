const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const auth = require('../middleware/auth');

const router = express.Router();

// lets the website (port 5173) send files to this route, whatever the server's CORS setup is
router.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// files are saved in  <server folder>/uploads
const dir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(dir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, dir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-z0-9]+/gi, '-')
      .slice(0, 40);
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // 200 MB
  fileFilter: (req, file, cb) => {
    const ok =
      (file.mimetype.startsWith('image/') && file.mimetype !== 'image/svg+xml') ||
      file.mimetype.startsWith('video/');
    cb(ok ? null : new Error('Only image and video files are allowed'), ok);
  },
});

// quick test: open http://localhost:5000/api/upload in the browser. It should show this message.
router.get('/', (req, res) => {
  res.json({ ok: true, message: 'Upload route is working. Files are sent here with POST.' });
});

// ADMIN ONLY: upload one file, get back its address
router.post('/', auth, (req, res) => {
  upload.single('file')(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!req.file) return res.status(400).json({ error: 'No file received' });
    res.json({ url: `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` });
  });
});

module.exports = router;