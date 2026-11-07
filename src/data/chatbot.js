// 

// ============================================================
// Planning Labs chatbot content. Edit freely.
// ORDER MATTERS in KEYWORDS: on a tie, the earlier entry wins.
// Nothing here redirects. Page links are optional buttons only.
// ============================================================

// ---- 1. Company details (leave '' until confirmed; the bot won't guess) ----
export const COMPANY = {
  phone: '',      // TODO e.g. '+91 98765 43210'
  email: '',      // TODO
  address: '',    // TODO
  mapUrl: '',     // TODO Google Maps link
  hours: '',      // TODO e.g. 'Mon to Sat, 10am to 7pm'
  linkedin: '',   // TODO
  instagram: '',  // TODO
  youtube: '',    // TODO
};

// ---- 2. Welcome + menu ----
export const WELCOME =
  "Hi there! 👋 Welcome to Planning Labs.\n\nWe help brands create engaging experiences and impactful marketing campaigns. I'm the Planning Labs Assistant, here to help you explore our services, discover our work, and connect with our team.\n\nWhat would you like to explore today?";

export const MENU = [
  { id: 'services', label: 'Explore Our Services' },
  { id: 'work', label: 'Our Work & Projects' },
  { id: 'about', label: 'About Planning Labs' },
  { id: 'careers', label: 'Careers & Opportunities' },
  { id: 'contact', label: 'Contact Us / Start a Project' },
];

export const ENQUIRY_CHIP = { id: 'enquiry', label: 'Leave my details' };
const withEnquiry = [ENQUIRY_CHIP, ...MENU];

// ---- 3. Enquiry flow ----
export const ENQUIRY_URL = '/api/enquiries'; // TODO confirm your POST route

export const ENQUIRY = {
  intro: "Great, I can help you get started. A few quick questions and I'll pass everything to our team.",
  steps: [
    { key: 'service', ask: 'Which area is this for?', options: ['Experiential Marketing', 'Digital Marketing', 'Not sure yet'] },
    { key: 'message', ask: 'Tell me a little about your project. What are you planning?' },
    { key: 'name', ask: "What's your name?" },
    { key: 'company', ask: 'Which company are you from?' },
    { key: 'contact', ask: 'What is your email or phone number, so the team can follow up?' },
  ],
  sendLabel: 'Send enquiry',
  cancelLabel: 'Cancel',
  success: 'Thank you! Your enquiry has been sent. Our team will get back to you soon.',
  error: "Sorry, I couldn't send that just now, and nothing has been saved. You can try again, or use our contact page.",
  cancelled: "No problem, I haven't sent anything. Is there anything else I can help with?",
};

// ---- 4. Projects shown as cards in the chat ----
// title is required. tag, text and to are optional (empty ones are not shown).
export const CHAT_PROJECTS = [
  { title: 'Lokmat Excellence Awards 2026', tag: '', text: '', to: '/milestones' },        // TODO tag + one line
  { title: 'BlackBuck IPO Listing', tag: '', text: '', to: '/milestones' },                // TODO
  { title: 'GCC Converge 2026', tag: '', text: '', to: '/milestones' },                    // TODO
  { title: 'Generali Central Town Hall 2026', tag: '', text: '', to: '/milestones' },      // TODO
];

// ---- 5. Services (one record each) ----
// group: 'experiential' | 'digital'. Order matters for keyword ties.
export const SERVICES = [
  // Digital
  { id: 'video', group: 'digital', name: 'Video & Commercial Production', slug: 'video-commercial-production',
    desc: 'Films, ad films and brand videos that tell your story well.',
    keywords: ['video', 'commercial', 'film', 'shoot', 'reel'] },
  { id: 'social', group: 'digital', name: 'Social Media Management', slug: 'social-media-management',
    desc: 'We plan, create and manage your social media so your brand stays active and engaging.',
    keywords: ['social', 'instagram', 'facebook', 'posts'] },
  { id: 'performance', group: 'digital', name: 'Performance Marketing', slug: 'performance-marketing',
    desc: 'Paid campaigns focused on leads, sales and measurable results.',
    keywords: ['performance', 'ads', 'ppc', 'leads', 'roi', 'campaign'] },
  { id: 'seo', group: 'digital', name: 'SEO', slug: 'seo',
    desc: 'Helping your website rank higher and get found on search.',
    keywords: ['seo', 'search', 'ranking', 'rank', 'google'] },
  { id: 'influencer', group: 'digital', name: 'Influencer Marketing', slug: 'influencer-marketing',
    desc: 'Connecting your brand with the right creators and audiences.',
    keywords: ['influencer', 'creator', 'collaboration'] },
  { id: 'website', group: 'digital', name: 'Website Development', slug: 'website-development',
    desc: 'Fast, good-looking websites built to convert visitors.',
    keywords: ['website', 'web', 'site', 'development', 'developer', 'app'] },
  { id: 'design', group: 'digital', name: 'Creative Design', slug: 'creative-design',
    desc: 'Branding, graphics and creatives that make your brand stand out.',
    keywords: ['design', 'creative', 'logo', 'branding', 'graphic', 'poster'] },
  { id: 'cgi', group: 'digital', name: 'CGI & Digital Content', slug: 'cgi-digital-content',
    desc: '3D visuals, animation and digital content for launches and campaigns.',
    keywords: ['cgi', '3d', 'animation', 'visual', 'vfx', 'motion'] },

  // Experiential
  { id: 'exhibitions', group: 'experiential', name: 'Exhibitions & Stall Design', slug: 'exhibitions-stall-design',
    desc: 'Eye-catching stalls and exhibition spaces that draw people in.',
    keywords: ['exhibition', 'stall', 'booth', 'expo', 'trade', 'fair', 'stand'] },
  { id: 'activations', group: 'experiential', name: 'Brand Activations', slug: 'brand-activations',
    desc: 'Creative brand experiences that help you engage your target audience.',
    keywords: ['activation', 'roadshow', 'sampling', 'promotion', 'consumer'] },
  { id: 'mice', group: 'experiential', name: 'MICE', slug: 'mice',
    desc: 'Meetings, incentives, conferences and exhibitions, planned end to end.',
    keywords: ['mice', 'incentive', 'meeting', 'offsite', 'travel'] },
  { id: 'conferences', group: 'experiential', name: 'Conferences & Product Launches', slug: 'conferences-product-launches',
    desc: 'Conferences and launch events that get your message across.',
    keywords: ['conference', 'launch', 'summit', 'seminar', 'product'] },
  { id: 'engagement', group: 'experiential', name: 'Employee Engagement', slug: 'employee-engagement',
    desc: 'Events and programmes that bring your teams together.',
    keywords: ['engagement', 'employee', 'townhall', 'culture'] },
  { id: 'outdoor', group: 'experiential', name: 'Outdoor Advertising', slug: 'outdoor-advertising',
    desc: 'Hoardings and outdoor media that put your brand in front of the city.',
    keywords: ['outdoor', 'hoarding', 'billboard', 'ooh', 'advertising'] },
  { id: 'production', group: 'experiential', name: 'Event Production & Fabrication', slug: 'event-production-fabrication',
    desc: 'Stages, sets and fabrication, built and delivered on site.',
    keywords: ['production', 'fabrication', 'fabricate', 'stage', 'lighting', 'setup'] },
  { id: 'events', group: 'experiential', name: 'Events', slug: 'events',
    desc: 'Corporate events, awards and celebrations, planned and run by our team.',
    keywords: ['event', 'celebration', 'gala', 'award'] },
];

const AREA = { experiential: 'Experiential Marketing', digital: 'Digital Marketing' };

const serviceAnswers = {};
const serviceKeywords = {};
SERVICES.forEach((s) => {
  // Info shown in the chat
  serviceAnswers[s.id] = {
    text: `${s.name}\n\n${s.desc}\n\nWould you like to discuss a project like this?`,
    links: [{ label: 'View full service page', to: `/services/${s.slug}` }],
    chips: [
      { id: `discuss_${s.id}`, label: 'Discuss this project' },
      { id: s.group, label: `Other ${AREA[s.group]} services` },
      { id: 'work', label: 'See our work' },
    ],
  };
  // Starts the enquiry with the area already filled in
  serviceAnswers[`discuss_${s.id}`] = { start: true, service: AREA[s.group] };
  serviceKeywords[s.id] = s.keywords;
});

const chipsFor = (group) =>
  SERVICES.filter((s) => s.group === group).map((s) => ({ id: s.id, label: s.name }));

const unknown = (what) => ({
  text: `I don't have ${what} confirmed yet. Would you like to leave your details so our team can reach you?`,
  links: [{ label: 'Contact page', to: '/contact' }],
  chips: withEnquiry,
});

// ---- 6. Answers ----
export const ANSWERS = {
  ...serviceAnswers,

  greeting: { text: 'Hello! What would you like to know about Planning Labs?', links: [] },

  enquiry: { start: true },

  // FAQs
  faqCost: {
    text: 'Project costs depend on the scope, requirements, deliverables and timeline. Share a few details about your project and the team can look at your needs.',
    links: [], chips: withEnquiry,
  },
  faqTime: {
    text: 'Timelines depend on the type of work, project scope and execution requirements. Our team can give you a more accurate timeline once they understand your brief.',
    links: [], chips: withEnquiry,
  },
  faqLocation: {
    text: 'Please share your location and project requirements, and our team will confirm availability and execution possibilities.',
    links: [], chips: withEnquiry,
  },

  // Company facts
  phone: COMPANY.phone
    ? {
        text: `You can call us on ${COMPANY.phone}.` + (COMPANY.hours ? ` We're available ${COMPANY.hours}.` : ''),
        links: [{ label: 'Call now', href: `tel:${COMPANY.phone.replace(/\s/g, '')}` }],
      }
    : unknown('our phone number'),
  email: COMPANY.email
    ? { text: `You can write to us at ${COMPANY.email}.`, links: [{ label: 'Send an email', href: `mailto:${COMPANY.email}` }] }
    : unknown('our email address'),
  address: COMPANY.address
    ? { text: `We're at ${COMPANY.address}.`, links: COMPANY.mapUrl ? [{ label: 'Open map', href: COMPANY.mapUrl }] : [] }
    : unknown('our office address'),
  hours: COMPANY.hours ? { text: `Our team is available ${COMPANY.hours}.`, links: [] } : unknown('our working hours'),
  social: (() => {
    const links = [
      COMPANY.linkedin && { label: 'LinkedIn', href: COMPANY.linkedin },
      COMPANY.instagram && { label: 'Instagram', href: COMPANY.instagram },
      COMPANY.youtube && { label: 'YouTube', href: COMPANY.youtube },
    ].filter(Boolean);
    return links.length ? { text: 'You can follow us here:', links } : unknown('our social media links');
  })(),

  // Topics (all answered inside the chat)
  about: {
    text: 'Planning Labs works across experiential and digital marketing, helping brands create engaging experiences and impactful campaigns.',
    links: [{ label: 'Read more about us', to: '/about' }],
    chips: [{ id: 'services', label: 'Explore Our Services' }, { id: 'work', label: 'Our Work & Projects' }, ENQUIRY_CHIP],
  },
  services: {
    text: 'We work across two areas. Experiential Marketing brings brands to life in person, and Digital Marketing grows them online. Which one are you interested in?',
    links: [],
    chips: [
      { id: 'experiential', label: 'Experiential Marketing' },
      { id: 'digital', label: 'Digital Marketing' },
    ],
  },
  experiential: {
    text: 'We help brands connect with audiences through engaging experiences, activations and events. Tap a service to see more:',
    links: [{ label: 'View full page', to: '/experiential-marketing' }],
    chips: [...chipsFor('experiential'), { id: 'digital', label: 'Digital Marketing' }],
  },
  digital: {
    text: "Looking to strengthen your brand's digital presence? Tap a service to see more:",
    links: [{ label: 'View full page', to: '/digital-marketing' }],
    chips: [...chipsFor('digital'), { id: 'experiential', label: 'Experiential Marketing' }],
  },
  work: {
    text: 'Here are some of our recent projects.',
    cards: CHAT_PROJECTS,
    links: [{ label: 'See all projects', to: '/our-work' }],
    chips: [{ id: 'services', label: 'Explore Our Services' }, ENQUIRY_CHIP],
  },
  careers: {
    text: "We'd love to hear from you! You can see current openings and how to apply on our Careers page.",
    links: [{ label: 'View careers', to: '/careers' }],
  },
  contact: {
    text: 'Happy to connect you with the team. You can leave your details right here, and I will pass them on.',
    links: [{ label: 'Contact page', to: '/contact' }],
    chips: withEnquiry,
  },
};

export const FALLBACK = {
  text: "I want to make sure you get the right information. I don't have a confirmed answer to that question yet. Would you like to leave your details so our team can help you?",
  links: [{ label: 'Contact page', to: '/contact' }],
  chips: withEnquiry,
};

// ---- 7. Keywords (single words; plurals and longer-word prefixes also match) ----
export const KEYWORDS = {
  enquiry: ['enquiry', 'inquiry', 'quote', 'quotation', 'proposal', 'organise', 'organize', 'start', 'requirement'],
  faqCost: ['cost', 'price', 'pricing', 'budget', 'charges', 'rates', 'fees', 'much'],
  faqTime: ['long', 'timeline', 'duration', 'weeks', 'days', 'time', 'turnaround', 'deadline', 'takes'],
  faqLocation: ['outside', 'mumbai', 'city', 'cities', 'india', 'abroad', 'international', 'nationwide'],
  ...serviceKeywords,
  phone: ['phone', 'number', 'mobile', 'whatsapp', 'call', 'dial'],
  email: ['email', 'mail', 'gmail'],
  address: ['address', 'office', 'located', 'where', 'directions', 'map', 'visit'],
  hours: ['hours', 'timing', 'timings', 'open', 'opening'],
  social: ['linkedin', 'youtube'],
  experiential: ['experiential'],
  digital: ['digital', 'online'],
  work: ['work', 'portfolio', 'project', 'case', 'insight', 'blog', 'showcase', 'clients'],
  careers: ['career', 'job', 'hiring', 'hire', 'vacancy', 'join', 'intern', 'recruitment'],
  contact: ['contact', 'reach', 'talk', 'connect', 'touch'],
  about: ['about', 'company', 'agency', 'who', 'background', 'labs'],
  services: ['service', 'offer', 'help'],
  greeting: ['hi', 'hello', 'hey', 'hii', 'namaste'],
};