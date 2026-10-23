const express = require('express');
const Page = require('../models/Page');
const auth = require('../middleware/auth'); // use YOUR existing admin-token middleware here
const router = express.Router();

// PUBLIC: the website reads SEO data for the page it is showing
router.get('/meta', async (req, res) => {
  const page = await Page.findOne({ slug: req.query.slug })
    .select('metaTitle metaDescription keywords ogImage indexable h1 -_id');
  if (!page) return res.status(404).json({});
  res.json(page);
});

// ADMIN: list all pages
router.get('/', auth, async (req, res) => {
  res.json(await Page.find().sort({ createdAt: 1 }));
});

// ADMIN: save one page
router.put('/:id', auth, async (req, res) => {
  const { _id, createdAt, updatedAt, __v, ...data } = req.body;
  const page = await Page.findByIdAndUpdate(req.params.id, data, { new: true });
  res.json(page);
});

module.exports = router;