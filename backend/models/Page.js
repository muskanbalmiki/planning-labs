const mongoose = require('mongoose');

const PageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  group: { type: String, default: '' },      // 'exp' | 'dig' | ''
  parent: { type: String, default: '' },
  h1: { type: String, default: '' },
  body: { type: String, default: '' },
  metaTitle: { type: String, default: '' },
  metaDescription: { type: String, default: '' },
  keywords: { type: String, default: '' },
  ogImage: { type: String, default: '' },
  indexable: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Page', PageSchema);