import { verticals } from '../data/services';
import { caseStudies } from '../data/caseStudies';
import { blogs } from '../data/blogs';

/* ============ ALL starter content in ONE file ============
   1. service approach text   2. service page builder   3. everything in src/content/
   Only used for the "Load current page content" buttons. */

// "How we work" text for every service. Keys must match the slugs in data/services.js exactly.

export const defaultApproach = {
  heading: null,
  intro: 'Backed by in-house production, design and measurement teams, so nothing depends on an external vendor’s timeline.',
  steps: [
    { title: 'Brief & discovery', text: 'We align on objective, audience and constraints before any concept work starts.' },
    { title: 'Concept & planning', text: 'Strategy, creative direction and a detailed project plan, shared for sign-off.' },
    { title: 'Production & execution', text: 'In-house production teams build and deliver, with weekly checkpoints.' },
    { title: 'Measurement & report', text: 'A closing report against the metrics we agreed on at the brief stage.' },
  ],
};

export const approachBySlug = {
  /* ---------- Experiential ---------- */
  events: {
    heading: 'How We Plan & Execute Corporate Events',
    intro: 'We bring together event planning, creative ideas and production coordination to deliver corporate events that reflect your brand and objectives.',
    steps: [
      { title: 'Brief & Discovery', text: 'We understand your event objectives, audience, venue requirements and budget.' },
      { title: 'Event Concept & Planning', text: 'We develop the event concept, experience, production requirements and execution plan.' },
      { title: 'Production & Execution', text: 'We coordinate venue setup, technical production, vendors and on-ground event operations.' },
      { title: 'Event Wrap-Up & Review', text: 'We oversee event closure, gather feedback and review the overall execution.' },
    ],
  },
  'exhibitions-stall-design': {
    heading: 'How We Design & Build Exhibition Stalls',
    intro: 'We combine creative stall design, practical space planning and quality fabrication to create exhibition experiences that reflect your brand and engage visitors.',
    steps: [
      { title: 'Brief & Requirements', text: 'We understand your brand, exhibition objectives, stall dimensions, visitor needs and budget.' },
      { title: 'Concept & 3D Design', text: 'We develop creative stall concepts, 3D visualizations and functional layouts that showcase your brand effectively.' },
      { title: 'Fabrication & Installation', text: 'We coordinate stall fabrication, branding, lighting, technical setup and on-site installation.' },
      { title: 'Quality Check & Handover', text: 'We inspect finishing, branding and functionality to ensure your exhibition stall is ready before the event opens.' },
    ],
  },
  'brand-activations': {
    heading: 'How We Plan & Execute Brand Activations',
    intro: 'We combine creative ideas, audience insights and on-ground execution to deliver brand activations and BTL campaigns that encourage meaningful consumer engagement.',
    steps: [
      { title: 'Brand & Audience Discovery', text: 'We understand your campaign objectives, target audience, activation locations and budget.' },
      { title: 'Activation Concept & Planning', text: 'We develop engaging campaign concepts, interactive activities, branding elements and execution plans.' },
      { title: 'On-Ground Activation & Execution', text: 'We coordinate activation setups, promoters, branding and consumer interactions across selected locations.' },
      { title: 'Campaign Performance & Reporting', text: 'We review audience participation, consumer feedback and available campaign results to evaluate effectiveness.' },
    ],
  },
  mice: {
    heading: 'How We Plan & Manage MICE Events',
    intro: 'We combine destination planning, corporate hospitality and event coordination to deliver seamless meetings, incentive programmes, conferences and exhibitions in India and abroad.',
    steps: [
      { title: 'Requirements & Discovery', text: 'We understand your business objectives, delegate profiles, destination preferences, event requirements and budget.' },
      { title: 'Destination & Logistics Planning', text: 'We plan venues, accommodation, travel arrangements, event schedules and delegate experiences based on your requirements.' },
      { title: 'Event Management & Execution', text: 'We coordinate hospitality, transportation, technical production, vendors and on-ground operations for smooth event delivery.' },
      { title: 'Event Closure & Feedback', text: 'We manage event wrap-up, review delegate feedback and assess the overall experience against your objectives.' },
    ],
  },
  'conferences-product-launches': {
    heading: 'How We Plan & Execute Conferences & Product Launches',
    intro: 'We combine strategic event planning, creative concepts and technical production to deliver corporate conferences and product launches that engage audiences and showcase your brand.',
    steps: [
      { title: 'Brief & Objectives', text: 'We understand your event goals, target audience, key messages, venue requirements and budget.' },
      { title: 'Concept & Experience Design', text: 'We develop conference themes, launch concepts, stage designs, event flow and audience engagement experiences.' },
      { title: 'Production & Live Execution', text: 'We coordinate staging, sound, lighting, LED screens, rehearsals and on-ground operations for smooth event execution.' },
      { title: 'Event Closure & Review', text: 'We manage event wrap-up, gather audience feedback and review execution outcomes against your objectives.' },
    ],
  },
  'employee-engagement': {
    heading: 'How We Plan & Deliver Employee Engagement Experiences',
    intro: 'We create engaging employee experiences through thoughtful planning, interactive activities and seamless execution to bring teams together and strengthen workplace connections.',
    steps: [
      { title: 'Understanding Your Team', text: 'We understand your workforce, engagement objectives, employee preferences, event format and budget.' },
      { title: 'Activity & Experience Planning', text: 'We design team-building activities, corporate offsites, town halls and engagement programmes suited to your team.' },
      { title: 'Event Setup & Execution', text: 'We coordinate activity zones, facilitators, event production and on-ground operations to ensure smooth participation.' },
      { title: 'Feedback & Engagement Review', text: 'We gather employee feedback, review participation and assess the overall experience against your engagement goals.' },
    ],
  },
  'outdoor-advertising': {
    heading: 'How We Plan & Execute Outdoor Advertising Campaigns',
    intro: 'We combine strategic media planning, location selection and campaign execution to help brands reach their target audiences through effective outdoor advertising and OOH media.',
    steps: [
      { title: 'Campaign Brief & Audience Analysis', text: 'We understand your advertising objectives, target audience, preferred locations, campaign duration and budget.' },
      { title: 'Media Planning & Site Selection', text: 'We identify suitable hoardings, transit media and outdoor advertising locations based on audience reach and visibility.' },
      { title: 'Media Buying & Campaign Execution', text: 'We coordinate media bookings, creative adaptations, printing, installation and campaign deployment across selected locations.' },
      { title: 'Campaign Monitoring & Reporting', text: 'We track campaign placements, verify installations and share execution reports to assess delivery against the approved media plan.' },
    ],
  },
  'event-production-fabrication': {
    heading: 'How We Manage Event Production & Fabrication',
    intro: 'We combine technical planning, stage fabrication and production expertise to deliver well-coordinated event setups with reliable sound, lighting and AV solutions.',
    steps: [
      { title: 'Technical Brief & Site Assessment', text: 'We understand your event requirements, venue layout, stage specifications, technical needs and budget.' },
      { title: 'Production Design & Planning', text: 'We develop stage layouts, fabrication plans, lighting designs and AV requirements based on the event concept.' },
      { title: 'Fabrication & Technical Setup', text: 'We coordinate stage fabrication, LED screens, sound systems, lighting installations and on-site technical setup.' },
      { title: 'Testing & Live Show Management', text: 'We conduct technical checks, manage rehearsals and oversee live production to ensure smooth event execution.' },
    ],
  },

  /* ---------- Digital ---------- */
  'social-media-management': {
    heading: 'How We Plan & Manage Social Media',
    intro: 'We combine social media strategy, creative content and consistent account management to help brands build their online presence, engage audiences and support business goals.',
    steps: [
      { title: 'Brand & Audience Research', text: 'We understand your brand, target audience, business goals, competitors and current social media performance.' },
      { title: 'Content Strategy & Planning', text: 'We develop platform-specific content calendars, creative concepts, reels and posting strategies aligned with your brand.' },
      { title: 'Content Creation & Management', text: 'We create engaging posts, videos and captions, manage publishing schedules and support audience interactions across platforms.' },
      { title: 'Performance Tracking & Optimization', text: 'We monitor reach, engagement, audience growth and content performance to refine your social media strategy.' },
    ],
  },
  'performance-marketing': {
    heading: 'How We Plan & Optimize Performance Marketing Campaigns',
    intro: 'We combine audience research, data-driven strategies and paid advertising to help businesses generate quality leads, improve conversions and maximize advertising performance.',
    steps: [
      { title: 'Business Goals & Audience Research', text: 'We understand your business objectives, target audience, competitors, advertising budget and lead generation goals.' },
      { title: 'Campaign Strategy & Planning', text: 'We develop Google Ads and Meta Ads strategies, audience targeting, ad creatives and budget allocation plans.' },
      { title: 'Campaign Launch & Optimization', text: 'We launch paid advertising campaigns, monitor performance and optimize targeting, creatives and bidding strategies.' },
      { title: 'Performance Tracking & Reporting', text: 'We track leads, conversions, cost per lead and return on ad spend to evaluate and improve campaign results.' },
    ],
  },
  seo: {
    heading: 'How We Approach Search Engine Optimization',
    intro: 'We combine technical SEO, keyword research and content optimization to improve website visibility, attract relevant organic traffic and support long-term business growth.',
    steps: [
      { title: 'Website Audit & Keyword Research', text: 'We analyze your website, competitors, search performance and relevant keywords to identify SEO opportunities.' },
      { title: 'SEO Strategy & Content Planning', text: 'We develop a targeted SEO strategy covering keyword mapping, content improvements, website structure and search intent.' },
      { title: 'On-Page & Technical SEO Optimization', text: 'We optimize website content, metadata, internal linking, technical elements and search engine crawlability to improve search visibility.' },
      { title: 'Performance Tracking & Reporting', text: 'We monitor keyword rankings, organic traffic, search impressions and conversions to measure progress and refine our SEO strategy.' },
    ],
  },
  'influencer-marketing': {
    heading: 'How We Plan & Execute Influencer Marketing Campaigns',
    intro: 'We combine influencer research, creative collaborations and campaign management to connect brands with relevant creators and engage the right audiences.',
    steps: [
      { title: 'Brand & Audience Discovery', text: 'We understand your campaign objectives, target audience, brand positioning, preferred platforms and budget.' },
      { title: 'Influencer Selection & Campaign Planning', text: 'We identify suitable influencers, evaluate audience relevance and develop campaign concepts, content briefs and collaboration plans.' },
      { title: 'Content Creation & Campaign Execution', text: 'We coordinate influencer partnerships, content approvals, publishing schedules and campaign activities across selected platforms.' },
      { title: 'Performance Tracking & Reporting', text: 'We monitor content reach, engagement, audience response and available campaign results to evaluate performance and identify improvements.' },
    ],
  },
  'video-commercial-production': {
    heading: 'How We Create & Produce Brand Videos',
    intro: 'We combine creative storytelling, professional video production and post-production expertise to create brand films, commercials and digital videos that connect with audiences.',
    steps: [
      { title: 'Creative Brief & Discovery', text: 'We understand your brand, video objectives, target audience, key messages and production budget.' },
      { title: 'Concept & Pre-Production', text: 'We develop creative concepts, scripts, storyboards, shot plans and production schedules aligned with your vision.' },
      { title: 'Filming & Production', text: 'We coordinate locations, cameras, lighting, sound, talent and on-set direction to capture the required footage.' },
      { title: 'Editing & Final Delivery', text: 'We handle video editing, colour grading, sound design, motion graphics and final exports for the intended platforms.' },
    ],
  },
  'website-development': {
    heading: 'How We Design & Develop Websites',
    intro: 'We combine website strategy, creative design and development expertise to build responsive, SEO-friendly websites that reflect your brand and support your business goals.',
    steps: [
      { title: 'Discovery & Requirements', text: 'We understand your business objectives, target audience, website requirements, desired features and budget.' },
      { title: 'Website Planning & UI/UX Design', text: 'We plan the website structure, user journeys, wireframes and visual designs to create an intuitive browsing experience.' },
      { title: 'Website Development & Integration', text: 'We develop responsive web pages, integrate essential features and optimize website functionality, speed and usability.' },
      { title: 'Testing, Launch & Handover', text: 'We test responsiveness, functionality and performance before launching your website and providing the necessary handover.' },
    ],
  },
  'creative-design': {
    heading: 'How We Create Impactful Brand & Graphic Designs',
    intro: 'We combine creative thinking, brand strategy and visual design to develop engaging brand identities, marketing creatives and campaign designs that communicate your message effectively.',
    steps: [
      { title: 'Creative Brief & Brand Discovery', text: 'We understand your brand identity, target audience, design objectives, visual preferences and project requirements.' },
      { title: 'Concept & Visual Direction', text: 'We develop creative concepts, mood boards, design styles and visual directions aligned with your brand.' },
      { title: 'Creative Design & Development', text: 'We design brand assets, social media creatives, marketing collaterals and campaign visuals tailored to different platforms.' },
      { title: 'Refinement & Final Delivery', text: 'We refine designs based on feedback and deliver approved creative assets in the required formats for digital and print use.' },
    ],
  },
  'cgi-digital-content': {
    heading: 'How We Create CGI & Digital Content',
    intro: 'We combine creative storytelling, 3D animation and CGI production to create engaging digital visuals for product advertising, brand campaigns and social media.',
    steps: [
      { title: 'Creative Brief & Discovery', text: 'We understand your brand, product details, creative objectives, target audience and visual requirements.' },
      { title: 'Concept & 3D Visualization', text: 'We develop creative concepts, storyboards, 3D models and visual references to define the look and feel of your content.' },
      { title: 'CGI Animation & Production', text: 'We create 3D animations, realistic product renders, visual effects and motion graphics to bring your ideas to life.' },
      { title: 'Rendering & Final Delivery', text: 'We refine animations, lighting, textures and visual effects before rendering and delivering content in the required formats.' },
    ],
  },
};


/*
  Builds the starting sections for ONE service page from the data you already have
  (data/services.js and serviceApproach.js). Used by:
    - the admin  ("Load current page content" button)
    - the public page (fallback when nothing is saved yet)
*/
export function buildServiceSeed(service, verticalName) {
  const approach = approachBySlug[service.slug] || defaultApproach;
  const name = service.name || '';

  return [
    {
      type: 'serviceHero',
      data: {
        eyebrow: verticalName,
        heading: name,
        text: service.summary || '',
        btn1Label: 'Start a project',
        btn2Label: 'See how we work',
      },
    },
    {
      type: 'approach',
      data: {
        eyebrow: 'Our approach',
        heading: approach.heading || `How we approach ${name.toLowerCase()}`,
        text: approach.intro,
        items: approach.steps.map((s) => `${s.title} | ${s.text}`).join('\n'),
      },
    },
    {
      type: 'relatedWork',
      data: { eyebrow: 'Related work', heading: 'Projects like this' },
    },
    {
      type: 'enquiry',
      data: {
        eyebrow: 'Enquire',
        heading: `Ready to talk ${name.toLowerCase()}?`,
        text: 'Share a few details and the right specialist on our team will follow up directly.',
      },
    },
  ];
}

// one entry per service page:  '/services/events', '/services/seo', ...
export const SERVICE_SEEDS = {};

Object.values(verticals || {}).forEach((v) => {
  (v.services || []).forEach((s) => {
    SERVICE_SEEDS[`/services/${s.slug}`] = buildServiceSeed(s, v.name);
  });
});

/*
  Current live content, split into sections. The admin shows a
  "Load current page content" button on an empty page and fills it from here.
  For a new page, add a file in src/content/ (copy _template.js). Nothing here changes.
*/


/* ============ case studies: one admin page per case study ============
   Built from data/caseStudies.js. The article is written as plain text:
     ## A heading      -> a heading
     - a bullet        -> a bullet point
     any other line    -> a paragraph
   Leave a blank line between blocks. */
const toMarkup = (content = []) =>
  content
    .map((b) =>
      [b.heading && `## ${b.heading}`, b.text, ...(Array.isArray(b.list) ? b.list.map((i) => `- ${i}`) : [])]
        .filter(Boolean)
        .join('\n')
    )
    .join('\n\n');

export function buildCaseSeed(cs) {
  const blocks =
    Array.isArray(cs.content) && cs.content.length
      ? cs.content
      : [
          cs.challenge && { heading: 'The challenge', text: cs.challenge },
          cs.approach && { heading: 'Our approach', text: cs.approach },
        ].filter(Boolean);

  return [
    {
      type: 'caseHero',
      data: { eyebrow: `Case study · ${cs.industry || ''}`, heading: cs.title, client: cs.client || '', image: '' },
    },
    {
      type: 'caseArticle',
      data: {
        summary: cs.summary || '',
        body: toMarkup(blocks),
        gallery: (cs.gallery || []).join('\n'),
        moreHeading: 'More from the event',
      },
    },
    {
      type: 'ctaBanner',
      data: {
        eyebrow: 'Your turn',
        heading: `Planning something similar${cs.client ? ` to ${cs.client}` : ''}?`,
        accent: '',
        text: '',
        btn1Label: 'Talk to our team',
        btn1Link: '/contact',
      },
    },
  ];
}

export const CASE_SEEDS = {};
// pages the admin can create by itself (name for each address)
export const PAGE_INFO = {};
(caseStudies || []).forEach((cs) => {
  const slug = `/case-studies/${cs.id}`;
  CASE_SEEDS[slug] = buildCaseSeed(cs);
  // (no separate admin pages are created any more: a case study is edited inside its card on the Case Studies page)
});

/* The detail page of a case study is edited inside its card on the Case Studies page.
   What the card does not hold yet comes from data/caseStudies.js, so the box in the admin
   always shows exactly what the live page shows. */
const CASE_DETAIL_KEYS = ['industry', 'client', 'heroImage', 'summary', 'body', 'gallery', 'moreHeading'];

export function caseDetailDefaults(id) {
  const cs = (caseStudies || []).find((c) => c.id === id);
  if (!cs) return {};
  const [, art] = buildCaseSeed(cs);
  return {
    industry: cs.industry || '',
    client: cs.client || '',
    heroImage: '',
    summary: art.data.summary,
    body: art.data.body,
    gallery: art.data.gallery,
    moreHeading: art.data.moreHeading,
  };
}

export function mergeCaseDetail(card = {}) {
  const out = { ...caseDetailDefaults(card.id) };
  CASE_DETAIL_KEYS.forEach((k) => {
    if (card[k] !== undefined) out[k] = card[k];
  });
  return out;
}


/* ============ blogs / insights: one admin page per article + the list page ============
   Built from data/blogs.js. Fields are read the same way the Insights pages read them. */
const bs = (v) => {
  if (v == null) return '';
  if (Array.isArray(v)) return v.map(bs).filter(Boolean).join(' ');
  if (typeof v === 'object') return '';
  return String(v);
};
const blogSlug = (b) => bs(b.slug || b.id);
const blogImg = (b) => bs(b.image || b.img || b.thumbnail || b.cover);
const blogText = (b) => bs(b.excerpt || b.summary || b.description);
const blogCat = (b) => bs(b.category || b.tag);
const blogTitle = (b) => bs(b.title || b.name) || 'Untitled';
const isGradient = (v) => /gradient\(|^url\(/.test(v);

// article body: a string (paragraphs split by a blank line), an array of strings,
// or an array of { heading, text, list } objects
const blogBlocks = (raw, fallback) => {
  const src = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? [raw] : String(raw || '').split(/\n{2,}/);
  const blocks = src
    .map((item) => {
      if (typeof item === 'string') return item.trim() ? { text: item.trim() } : null;
      if (item && typeof item === 'object') {
        const heading = bs(item.heading || item.title || item.h);
        const text = bs(item.text || item.body || item.paragraph || item.content || item.p);
        const list = Array.isArray(item.list) ? item.list.map(bs).filter(Boolean) : [];
        return heading || text || list.length ? { heading, text, list } : null;
      }
      return null;
    })
    .filter(Boolean);
  return blocks.length ? blocks : fallback ? [{ text: fallback }] : [];
};

export function buildBlogSeed(b) {
  const blocks = blogBlocks(b.content || b.body || b.text || b.article || '', blogText(b));
  const img = blogImg(b);
  return [
    {
      type: 'blogHero',
      data: {
        eyebrow: blogCat(b),
        heading: blogTitle(b),
        date: bs(b.date || b.published),
        readTime: bs(b.readTime || b.read_time),
        image: img && !isGradient(img) ? img : '',
        cover: img && isGradient(img) ? img : '',
      },
    },
    {
      type: 'blogArticle',
      data: {
        // the intro is shown only when the article has more than one block (as before)
        summary: blocks.length > 1 ? blogText(b) : '',
        body: toMarkup(blocks),
        images: '',
      },
    },
    {
      type: 'ctaBanner',
      data: {
        eyebrow: "Let's talk",
        heading: "Have a brief? Let's plan it.",
        accent: '',
        text: '',
        btn1Label: 'Send a brief',
        btn1Link: '/contact',
      },
    },
  ];
}

// card of the list page (JSON text in the admin, because titles can contain "|")
const blogCard = (b) => {
  const img = blogImg(b);
  return {
    slug: blogSlug(b),
    category: blogCat(b),
    title: blogTitle(b),
    text: blogText(b),
    date: bs(b.date || b.published),
    readTime: bs(b.readTime || b.read_time),
    image: img && !isGradient(img) ? img : '',
    cover: img && isGradient(img) ? img : '',
  };
};

export const BLOG_SEEDS = {};
(blogs || []).forEach((b) => {
  const slug = `/insights/${blogSlug(b)}`;
  BLOG_SEEDS[slug] = buildBlogSeed(b);
  PAGE_INFO[slug] = { name: blogTitle(b) };
});
// the list page itself already exists in the admin: it only gets starter sections
BLOG_SEEDS['/insights'] = [
  {
    type: 'hero',
    data: {
      eyebrow: 'Insights & blogs',
      heading: 'Notes from the field — experiential and digital',
      accent: '',
      text: "What we're learning from the projects we plan, build and measure.",
    },
  },
  {
    type: 'insightGrid',
    data: { allLabel: 'All', items: JSON.stringify((blogs || []).map(blogCard)) },
  },
];

// Every file in src/content/ is collected automatically (no list to edit here).
const contentFiles = import.meta.glob('../content/*.js', { eager: true });

const FROM_FILES = {};
Object.values(contentFiles).forEach((m) => {
  const c = m.default;
  if (c && c.slug && Array.isArray(c.sections)) FROM_FILES[c.slug] = c.sections;
});

// service pages are built from data/services.js, the rest come from src/content/
export const PAGE_SEEDS = {
  ...SERVICE_SEEDS,
  ...CASE_SEEDS,
  ...BLOG_SEEDS,
  ...FROM_FILES,
};