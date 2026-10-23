const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Media = require('../models/Media');
const auth = require('../middleware/auth');

const router = express.Router();
const dir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(dir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, dir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const base = path.basename(file.originalname, ext)
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'file';
    cb(null, `${Date.now()}-${base}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB per file
  fileFilter: (req, file, cb) => {
    if (/^(image|video)\//.test(file.mimetype)) cb(null, true);
    else cb(new Error('Only images and videos are allowed'));
  },
}).array('files', 20);

// list everything
router.get('/', auth, async (req, res) => {
  res.json(await Media.find().sort({ createdAt: -1 }));
});

// upload one or many files
router.post('/', auth, (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      const msg = err.code === 'LIMIT_FILE_SIZE' ? 'A file is larger than 100 MB' : err.message;
      return res.status(400).json({ error: msg });
    }
    if (!req.files || !req.files.length) return res.status(400).json({ error: 'No files received' });

    const docs = await Media.insertMany(req.files.map((f) => ({
      name: f.originalname,
      filename: f.filename,
      url: `/uploads/${f.filename}`,
      kind: f.mimetype.startsWith('video') ? 'video' : 'image',
      size: f.size,
      mimetype: f.mimetype,
    })));
    res.status(201).json(docs);
  });
});

// delete the record and the file
router.delete('/:id', auth, async (req, res) => {
  const m = await Media.findByIdAndDelete(req.params.id);
  if (m) fs.unlink(path.join(dir, m.filename), () => {});
  res.json({ ok: true });
});

module.exports = router;
