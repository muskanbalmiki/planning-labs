const express = require('express');
const Page = require('../models/Page');
const auth = require('../middleware/auth');
const router = express.Router();

// the only fields the admin is allowed to change
const EDITABLE = [
  'name', 'slug', 'group', 'parent', 'h1', 'body',
  'metaTitle', 'metaDescription', 'keywords', 'ogImage', 'indexable',
];

// keeps a clean shape before saving. Any section type name is accepted,
// so new section types never need a change here.
function cleanSections(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter((s) => s && typeof s.type === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(s.type))
    .map((s) => ({
      id: String(s.id || Math.random().toString(36).slice(2, 10)),
      type: s.type,
      hidden: !!s.hidden,
      data: s.data && typeof s.data === 'object' ? s.data : {},
    }));
}

// PUBLIC: the website reads SEO data for the page it is showing
router.get('/meta', async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.query.slug })
      .select('metaTitle metaDescription keywords ogImage indexable h1 -_id');
    if (!page) return res.status(404).json({});
    res.json(page);
  } catch (err) {
    console.error(err);
    res.status(500).json({});
  }
});

// PUBLIC: the website reads the visible sections of a page
router.get('/content', async (req, res) => {
  try {
    const page = await Page.findOne({ slug: req.query.slug, status: { $ne: 'draft' } })
      .select('name h1 sections -_id');
    if (!page) return res.status(404).json({ sections: [] });
    res.json({
      name: page.name,
      h1: page.h1,
      sections: (page.sections || []).filter((s) => !s.hidden),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ sections: [] });
  }
});

// ADMIN: list all pages
router.get('/', auth, async (req, res) => {
  try {
    res.json(await Page.find().sort({ createdAt: 1 }));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to load pages' });
  }
});

// ADMIN: create a new page
router.post('/', auth, async (req, res) => {
  try {
    const data = {};
    for (const key of EDITABLE) {
      if (req.body && req.body[key] !== undefined) data[key] = req.body[key];
    }
    if (!data.name || !data.slug) {
      return res.status(400).json({ error: 'A page needs a name and an address (slug)' });
    }
    data.slug = String(data.slug).trim();
    if (!data.slug.startsWith('/')) data.slug = `/${data.slug}`;
    if (await Page.findOne({ slug: data.slug })) {
      return res.status(409).json({ error: 'A page with this address already exists' });
    }
    data.sections = cleanSections(req.body.sections);
    data.status = req.body.status === 'draft' ? 'draft' : 'published';
    const page = await Page.create(data);
    res.status(201).json(page);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Could not create: ' + err.message });
  }
});

// ADMIN: save one page
router.put('/:id', auth, async (req, res) => {
  try {
    const data = {};
    for (const key of EDITABLE) {
      if (req.body && req.body[key] !== undefined) data[key] = req.body[key];
    }
    if (req.body && req.body.sections !== undefined) {
      data.sections = cleanSections(req.body.sections);
    }
    const page = await Page.findByIdAndUpdate(req.params.id, { $set: data }, {
      new: true,
      runValidators: true,
    });
    if (!page) return res.status(404).json({ error: 'Page not found' });
    res.json(page);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Could not save: ' + err.message });
  }
});

module.exports = router;
