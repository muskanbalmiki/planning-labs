// const mongoose = require('mongoose');

// // every section type the admin can save (matches src/admin/sectionTypes.js)
// const SECTION_TYPES = [
//   // original sections
//   'banner', 'text', 'textImage', 'video', 'cta',

//   // About page
//   'hero', 'intro', 'twoCards', 'steps', 'columns',
//   'timeline', 'profile', 'team', 'ctaBanner',

//   // service pages
//   'serviceHero', 'approach', 'relatedWork', 'enquiry', 'serviceMedia',

//   // Experiential Marketing page
//   'xmPage',

//   // Our Work page
//   'projectGrid', 'cardGrid',

//   // Case Studies list page + case study detail pages
//   'caseGrid', 'caseHero', 'caseArticle',

//   // Insights (blog) pages
//   'insightGrid', 'blogHero', 'blogArticle',

//   // Careers page
//   'perks', 'jobList',

//   // Home page
//   'homeHero', 'homeServices', 'homeClients', 'homeTestimonials',
//   'homeFeatured', 'homeMilestones', 'homeIndustries', 'homeInsights',
//   'homeContact',
//   'homeBlock', // old single block, kept so earlier saved rows still load
// ];

// const sectionSchema = new mongoose.Schema(
//   {
//     id: { type: String, required: true },
//     type: { type: String, required: true },
//     hidden: { type: Boolean, default: false },
//     data: { type: mongoose.Schema.Types.Mixed, default: {} },
//   },
//   { _id: false, minimize: false }
// );

// const pageSchema = new mongoose.Schema(
//   {
//     name: { type: String, trim: true },
//     slug: { type: String, trim: true, index: true },
//     group: { type: String },
//     parent: { type: mongoose.Schema.Types.Mixed }, // keeps working whether you store an id or a name
//     status: { type: String, default: 'published' },

//     h1: { type: String },
//     body: { type: String },

//     metaTitle: { type: String },
//     metaDescription: { type: String },
//     keywords: { type: String },
//     ogImage: { type: String },
//     indexable: { type: Boolean, default: true },

//     sections: { type: [sectionSchema], default: [] },
//   },
//   {
//     timestamps: true,
//     strict: false,   // keeps any extra fields your pages already have
//     minimize: false,
//   }
// );

// const Page = mongoose.models.Page || mongoose.model('Page', pageSchema);

// Page.SECTION_TYPES = SECTION_TYPES;

// module.exports = Page;

const mongoose = require('mongoose');

// every section type the admin can save (matches src/admin/sectionTypes.js)
const SECTION_TYPES = [
  // original sections
  'banner', 'text', 'textImage', 'video', 'cta',

  // About page
  'hero', 'intro', 'twoCards', 'steps', 'columns',
  'timeline', 'profile', 'team', 'ctaBanner',

  // service pages
  'serviceHero', 'approach', 'relatedWork', 'enquiry', 'serviceMedia',

  // Experiential Marketing page
  'xmPage',

  // Our Work page
  'projectGrid', 'cardGrid',

  // Case Studies list page + case study detail pages
  'caseGrid', 'caseHero', 'caseArticle',

  // Insights (blog) pages
  'insightGrid', 'blogHero', 'blogArticle',

  // Careers page
  'perks', 'jobList',

  // Home page
  'homeHero', 'homeStats', 'homeServices', 'homeClients', 'homeTestimonials',
  'homeFeatured', 'homeMilestones', 'homeIndustries', 'homeInsights',
  'homeContact',
  'homeBlock', // old single block, kept so earlier saved rows still load

    // Contact page
  'contactDetails', 'contactMap', 'contactForm',
    // Site header
  'siteBranding',
    // Site header and footer
  'siteBranding', 'siteFooter',
];

const sectionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, required: true },
    hidden: { type: Boolean, default: false },
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { _id: false, minimize: false }
);

const pageSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    slug: { type: String, trim: true, index: true },
    group: { type: String },
    parent: { type: mongoose.Schema.Types.Mixed }, // keeps working whether you store an id or a name
    status: { type: String, default: 'published' },

    h1: { type: String },
    body: { type: String },

    metaTitle: { type: String },
    metaDescription: { type: String },
    keywords: { type: String },
    ogImage: { type: String },
    indexable: { type: Boolean, default: true },

    sections: { type: [sectionSchema], default: [] },
  },
  {
    timestamps: true,
    strict: false,   // keeps any extra fields your pages already have
    minimize: false,
  }
);

const Page = mongoose.models.Page || mongoose.model('Page', pageSchema);

Page.SECTION_TYPES = SECTION_TYPES;

module.exports = Page;