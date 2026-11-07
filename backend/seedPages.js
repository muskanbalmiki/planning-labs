require('dotenv').config();
const mongoose = require('mongoose');
const Page = require('./models/Page');

const pages = [
  ['Home', '/', ''], ['About Planning Labs', '/about', ''],
  ['Experiential Marketing', '/experiential-marketing', 'exp'],
  ['Events', '/services/events', 'exp'],
  ['Exhibitions and Stall Design', '/services/exhibitions-stall-design', 'exp'],
  ['Brand Activations', '/services/brand-activations', 'exp'],
  ['MICE', '/services/mice', 'exp'],
  ['Conferences and Product Launches', '/services/conferences-product-launches', 'exp'],
  ['Employee Engagement', '/services/employee-engagement', 'exp'],
  ['Outdoor Advertising', '/services/outdoor-advertising', 'exp'],
  ['Event Production and Fabrication', '/services/event-production-fabrication', 'exp'],
  ['Digital Marketing', '/digital-marketing', 'dig'],
  ['Social Media Management', '/services/social-media-management', 'dig'],
  ['Performance Marketing', '/services/performance-marketing', 'dig'],
  ['SEO', '/services/seo', 'dig'],
  ['Influencer Marketing', '/services/influencer-marketing', 'dig'],
  ['Video and Commercial Production', '/services/video-commercial-production', 'dig'],
  ['Website Development', '/services/website-development', 'dig'],
  ['Creative Design', '/services/creative-design', 'dig'],
  ['CGI and Digital Content', '/services/cgi-digital-content', 'dig'],
  ['Our Work', '/our-work', ''], ['Case Studies', '/case-studies', ''],
  ['Insights / Blogs', '/insights', ''], ['Careers', '/careers', ''],
  ['Contact', '/contact', ''], ['Website Search', '/search', ''],
];

(async () => {
  // await mongoose.connect('mongodb://localhost:27017/planninglabs');
  await mongoose.connect(process.env.MONGO_URI);
  for (const [name, slug, group] of pages) {
    await Page.updateOne({ slug }, { $setOnInsert: { name, slug, group, h1: name } }, { upsert: true });
  }
  console.log('Seeded', await Page.countDocuments(), 'pages');
  process.exit();
})();