// All chatbot text lives here. Edit the answers freely.
// Check that the "to" paths match your router (e.g. /about, /careers, /contact).

export const WELCOME =
  "Hi! I'm the Planning Labs assistant. Ask me about our services, work or careers, or pick a topic below.";

export const MENU = [
  { id: 'services', label: 'Our services' },
  { id: 'experiential', label: 'Experiential Marketing' },
  { id: 'digital', label: 'Digital Marketing' },
  { id: 'work', label: 'Our work' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact us' },
];

export const ANSWERS = {
  greeting: {
    text: 'Hello! What would you like to know about Planning Labs?',
    links: [],
  },
  about: {
    text: 'Planning Labs is a marketing agency with two disciplines and one accountable team: Experiential Marketing and Digital Marketing.',
    links: [{ label: 'About Planning Labs', to: '/about' }],
  },
  services: {
    text: 'We work across two verticals. Experiential Marketing brings brands to life in person, and Digital Marketing grows them online. Pick one to see its services.',
    links: [
      { label: 'Experiential Marketing', to: '/experiential-marketing' },
      { label: 'Digital Marketing', to: '/digital-marketing' },
    ],
  },
  experiential: {
    text: 'Experiential Marketing covers events, exhibitions and stall design, brand activations, MICE, conferences and product launches, employee engagement, outdoor advertising, and event production and fabrication.',
    links: [{ label: 'Explore Experiential', to: '/experiential-marketing' }],
  },
  digital: {
    text: 'Digital Marketing covers social media management, performance marketing, SEO, influencer marketing, video and commercial production, website development, creative design, and CGI and digital content.',
    links: [{ label: 'Explore Digital', to: '/digital-marketing' }],
  },
  work: {
    text: 'You can see recent projects across both disciplines on our Our Work page, and read our latest thinking in Insights.',
    links: [
      { label: 'Our Work', to: '/our-work' },
      { label: 'Insights', to: '/insights' },
    ],
  },
  careers: {
    text: 'Interested in joining the team? You can see current openings on our Careers page.',
    links: [{ label: 'View careers', to: '/careers' }],
  },
  contact: {
    text: 'Have a brief? Share it through our contact form and the team will get back to you.',
    links: [{ label: "Let's talk", to: '/contact' }],
  },
};

export const FALLBACK = {
  text: "I'm not sure about that one. Pick a topic below, or send your question through our contact page.",
  links: [{ label: 'Contact us', to: '/contact' }],
};

// Words that trigger each answer when the visitor types a question.
export const KEYWORDS = {
  greeting: ['hi', 'hello', 'hey', 'hii'],
  about: ['about', 'company', 'agency', 'who', 'team'],
  services: ['service', 'offer', 'help', 'do'],
  experiential: ['experiential', 'event', 'exhibition', 'stall', 'activation', 'mice', 'conference', 'launch', 'outdoor', 'fabrication', 'engagement'],
  digital: ['digital', 'social', 'seo', 'performance', 'influencer', 'video', 'website', 'design', 'cgi', 'ads'],
  work: ['work', 'portfolio', 'project', 'case', 'insight', 'blog'],
  careers: ['career', 'job', 'hiring', 'hire', 'vacancy', 'join', 'intern'],
  contact: ['contact', 'quote', 'price', 'pricing', 'cost', 'budget', 'brief', 'enquiry', 'email', 'call', 'phone', 'talk', 'reach', 'address', 'location'],
};