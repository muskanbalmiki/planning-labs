const TEXT = 'text';
const AREA = 'textarea';
const IMG = 'image';
const VIDEO = 'video'; // same as text, but shows a preview player in the admin
const PROJ = 'projects'; // a list of project cards (title, category, industry, year, service, photos)
const CASES = 'cases'; // the case study cards of the list page
const POSTS = 'posts'; // the blog cards of the Insights list page
const JOBS = 'jobs'; // the open roles of the Careers page
const IMGS = 'images'; // several photos at once (upload from the computer, reorder, remove)

// repeated field groups
const HEAD = [
  { key: 'eyebrow', label: 'Small label above heading', type: TEXT },
  { key: 'heading', label: 'Heading (white part)', type: TEXT },
  { key: 'accent', label: 'Heading (orange part)', type: TEXT },
];
const BUTTONS = [
  { key: 'btn1Label', label: 'Main button label', type: TEXT },
  { key: 'btn1Link', label: 'Main button link', type: TEXT, hint: 'Example: /contact or https://example.com' },
  { key: 'btn2Label', label: 'Second link label', type: TEXT },
  { key: 'btn2Link', label: 'Second link target', type: TEXT },
];
const LIST_HINT = 'One per line.';

export const SECTION_TYPES = {
  /* ================= your original sections (unchanged) ================= */
  banner: {
    label: 'Banner',
    fields: [
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'subheading', label: 'Sub-heading', type: AREA },
      { key: 'buttonText', label: 'Button text', type: TEXT },
      { key: 'buttonLink', label: 'Button link', type: TEXT, hint: 'Example: /contact or https://example.com' },
      { key: 'image', label: 'Background image', type: IMG },
      { key: 'imageAlt', label: 'Image description (for Google)', type: TEXT, hint: 'Describes the image for Google and screen readers.' },
      { key: 'video', label: 'Background video (optional)', type: VIDEO },
    ],
  },
  text: {
    label: 'Text block',
    fields: [
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'body', label: 'Text', type: AREA },
    ],
  },
  textImage: {
    label: 'Text + image',
    fields: [
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'body', label: 'Text', type: AREA },
      { key: 'image', label: 'Image', type: IMG },
      { key: 'imageAlt', label: 'Image alt text', type: TEXT },
      { key: 'imageSide', label: 'Image position', type: 'select', options: [['right', 'Right'], ['left', 'Left']] },
      { key: 'buttonText', label: 'Button text', type: TEXT },
      { key: 'buttonLink', label: 'Button link', type: TEXT },
    ],
  },
  video: {
    label: 'Video',
    fields: [
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'videoUrl', label: 'Video (upload a file or paste a YouTube link)', type: VIDEO },
      { key: 'caption', label: 'Caption', type: TEXT },
    ],
  },
  cta: {
    label: 'Call to action',
    fields: [
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'body', label: 'Text', type: AREA },
      { key: 'buttonText', label: 'Button text', type: TEXT },
      { key: 'buttonLink', label: 'Button link', type: TEXT },
    ],
  },

  /* ================= new sections for the About page ================= */
  hero: {
    label: 'Hero (top of page)',
    fields: [...HEAD, { key: 'text', label: 'Intro text', type: AREA }, ...BUTTONS],
  },
  intro: {
    label: 'Intro with numbers',
    fields: [
      ...HEAD,
      { key: 'text', label: 'Paragraphs', type: AREA, hint: 'Leave a blank line between paragraphs.' },
      { key: 'stats', label: 'Numbers', type: AREA, hint: 'One per line: 40+ | Team members' },
    ],
  },
  twoCards: {
    label: 'Two cards (vision / mission)',
    fields: [
      ...HEAD,
      { key: 'c1Label', label: 'Card 1 label', type: TEXT },
      { key: 'c1Title', label: 'Card 1 title', type: TEXT },
      { key: 'c1Text', label: 'Card 1 text', type: AREA },
      { key: 'c1Tags', label: 'Card 1 tags', type: AREA, hint: LIST_HINT },
      { key: 'c2Label', label: 'Card 2 label', type: TEXT },
      { key: 'c2Title', label: 'Card 2 title', type: TEXT },
      { key: 'c2Text', label: 'Card 2 text', type: AREA },
      { key: 'c2Tags', label: 'Card 2 tags', type: AREA, hint: LIST_HINT },
    ],
  },
  steps: {
    label: 'Numbered steps',
    fields: [
      ...HEAD,
      { key: 'text', label: 'Intro text', type: AREA },
      { key: 'items', label: 'Steps', type: AREA, hint: 'One per line: Title | Short text' },
    ],
  },
  columns: {
    label: 'Two lists (what we do)',
    fields: [
      ...HEAD,
      { key: 'c1Title', label: 'Column 1 title', type: TEXT },
      { key: 'c1Text', label: 'Column 1 intro', type: AREA },
      { key: 'c1List', label: 'Column 1 list', type: AREA, hint: LIST_HINT },
      { key: 'c2Title', label: 'Column 2 title', type: TEXT },
      { key: 'c2Text', label: 'Column 2 intro', type: AREA },
      { key: 'c2List', label: 'Column 2 list', type: AREA, hint: LIST_HINT },
    ],
  },
  timeline: {
    label: 'Timeline',
    fields: [
      ...HEAD,
      { key: 'text', label: 'Intro text', type: AREA },
      { key: 'items', label: 'Timeline entries', type: AREA, hint: 'One per line: Year | Title | Text' },
    ],
  },
  profile: {
    label: 'Leader profile',
    fields: [
      { key: 'eyebrow', label: 'Small label above name', type: TEXT },
      { key: 'name', label: 'Name', type: TEXT },
      { key: 'role', label: 'Role', type: TEXT },
      { key: 'photo', label: 'Photo', type: IMG },
      { key: 'bio', label: 'Short bio', type: AREA },
      { key: 'sideLabel', label: 'Right side label', type: TEXT },
      { key: 'sideHeading', label: 'Right side heading', type: TEXT },
      { key: 'sideText', label: 'Right side text', type: AREA, hint: 'Leave a blank line between paragraphs.' },
    ],
  },
  team: {
    label: 'Team and presence',
    fields: [
      ...HEAD,
      { key: 'text', label: 'Intro text', type: AREA },
      { key: 'teamTags', label: 'Team areas', type: AREA, hint: LIST_HINT },
      { key: 'image', label: 'Team photo (optional)', type: IMG },
      { key: 'video', label: 'Team video (optional)', type: VIDEO },
      { key: 'presenceLabel', label: 'Presence label', type: TEXT },
      { key: 'presenceHeading', label: 'Presence heading', type: TEXT },
      { key: 'locations', label: 'Locations', type: AREA, hint: LIST_HINT },
      { key: 'noteTitle', label: 'Note title', type: TEXT },
      { key: 'noteText', label: 'Note text', type: AREA },
    ],
  },
  ctaBanner: {
    label: 'Call to action (large)',
    fields: [...HEAD, { key: 'text', label: 'Text', type: AREA }, ...BUTTONS],
  },

  /* ================= service pages (Events, SEO, ...) ================= */
  serviceHero: {
    label: 'Service hero (top of page)',
    fields: [
      { key: 'eyebrow', label: 'Small label (service group)', type: TEXT },
      { key: 'heading', label: 'Service name (main heading)', type: TEXT },
      { key: 'text', label: 'Short summary', type: AREA },
      { key: 'btn1Label', label: 'Main button label', type: TEXT },
      { key: 'btn2Label', label: 'Second button label', type: TEXT },
      { key: 'image', label: 'Background image (optional)', type: IMG },
      { key: 'video', label: 'Background video (optional)', type: VIDEO },
    ],
  },
  approach: {
    label: 'How we work (4 steps)',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT },
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'text', label: 'Intro text', type: AREA },
      { key: 'items', label: 'Steps', type: AREA, hint: 'One per line: Step title | Step text' },
    ],
  },
  relatedWork: {
    label: 'Related projects (picked automatically)',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT },
      { key: 'heading', label: 'Heading', type: TEXT },
    ],
  },
  enquiry: {
    label: 'Enquiry form',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT },
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'text', label: 'Text', type: AREA },
    ],
  },

  /* ================= Our Work page ================= */
  projectGrid: {
    label: 'Project cards (Our Work)',
    fields: [
      { key: 'allLabel', label: 'Name of the "all" filter', type: TEXT, hint: 'Leave empty for: All Work' },
      { key: 'expLabel', label: 'Name of the Experiential filter', type: TEXT, hint: 'Leave empty for: Experiential' },
      { key: 'digLabel', label: 'Name of the Digital filter', type: TEXT, hint: 'Leave empty for: Digital' },
      { key: 'allIndLabel', label: 'Name of the "all industries" filter', type: TEXT, hint: 'Leave empty for: All Industries' },
      { key: 'industries', label: 'Industry filters (optional)', type: AREA, hint: 'One per line. Leave empty to use the industries of the projects below.' },
      { key: 'items', label: 'Projects', type: PROJ, hint: 'The first photo of a project is its card photo. All photos open in the gallery.' },
    ],
  },

  /* ================= Case Studies list page ================= */
  caseGrid: {
    label: 'Case study cards (list page)',
    fields: [
      { key: 'allLabel', label: 'Name of the "all" filter', type: TEXT, hint: 'Leave empty for: All' },
      {
        key: 'items',
        label: 'Case studies',
        type: CASES,
        hint: 'Each case study holds its card AND its detail page. The filter buttons are made from the Category.',
      },
      { key: 'ctaEyebrow', label: 'Detail pages: closing block label', type: TEXT, hint: 'Leave empty for: Your turn' },
      { key: 'ctaHeading', label: 'Detail pages: closing block heading', type: TEXT, hint: 'Use {client} for the client name. Leave empty for: Planning something similar to {client}?' },
      { key: 'ctaButton', label: 'Detail pages: closing button label', type: TEXT, hint: 'Leave empty for: Talk to our team' },
      { key: 'ctaLink', label: 'Detail pages: closing button link', type: TEXT, hint: 'Leave empty for: /contact' },
    ],
  },

  /* ================= Insights (blog) pages ================= */
  insightGrid: {
    label: 'Blog cards (Insights list page)',
    fields: [
      { key: 'allLabel', label: 'Name of the "all" filter', type: TEXT, hint: 'Leave empty for: All' },
      { key: 'items', label: 'Blog cards', type: POSTS, hint: 'The filter buttons are made from the Category of the cards.' },
    ],
  },
  blogHero: {
    label: 'Blog article: top banner',
    fields: [
      { key: 'eyebrow', label: 'Category label', type: TEXT },
      { key: 'heading', label: 'Title', type: TEXT },
      { key: 'date', label: 'Date', type: TEXT, hint: 'Example: 2026-07-09' },
      { key: 'readTime', label: 'Read time', type: TEXT, hint: 'Example: 5 min read' },
      { key: 'image', label: 'Background photo (optional)', type: IMG, hint: 'Leave empty to keep the colour gradient.' },
    ],
  },
  blogArticle: {
    label: 'Blog article: text and images',
    fields: [
      { key: 'summary', label: 'Short intro', type: AREA },
      {
        key: 'body',
        label: 'Article',
        type: AREA,
        rows: 20,
        hint: 'Start a line with ## for a heading and with - for a bullet. Any other line is a paragraph. Leave a blank line between blocks.',
      },
      { key: 'images', label: 'Images shown under the article', type: IMGS },
    ],
  },

  /* ================= Careers page ================= */
  perks: {
    label: 'Why join us (3 cards)',
    fields: [
      {
        key: 'items',
        label: 'Cards',
        type: AREA,
        rows: 8,
        hint: 'One card per line: icon | Title | Text. Icons you can use: bi-lightbulb, bi-tools, bi-graph-up-arrow, bi-people, bi-rocket-takeoff, bi-heart, bi-star, bi-trophy, bi-globe, bi-cup-hot',
      },
    ],
  },
  jobList: {
    label: 'Open roles (Careers page)',
    fields: [
      { key: 'eyebrow', label: 'Small label above the number of roles', type: TEXT, hint: 'Leave empty for: Open roles' },
      { key: 'allLabel', label: 'Name of the "all" filter', type: TEXT, hint: 'Leave empty for: All' },
      { key: 'applyLabel', label: 'Apply button label', type: TEXT, hint: 'Leave empty for: Apply on Indeed' },
      { key: 'applyUrl', label: 'Apply link (used by roles without their own link)', type: TEXT, hint: 'Your Indeed company page, or any link.' },
      { key: 'emptyTitle', label: 'Text when a team has no roles: heading', type: TEXT },
      { key: 'emptyText', label: 'Text when a team has no roles: message', type: AREA },
      { key: 'items', label: 'Roles', type: JOBS, hint: 'The department filter buttons are made from the Department of the roles.' },
    ],
  },

  /* ================= case study pages ================= */
  caseHero: {
    label: 'Case study: top banner',
    fields: [
      { key: 'eyebrow', label: 'Small label (example: Case study · BFSI)', type: TEXT },
      { key: 'heading', label: 'Title', type: TEXT },
      { key: 'client', label: 'Client name', type: TEXT },
      { key: 'image', label: 'Background photo (optional)', type: IMG, hint: 'Leave empty to keep the colour gradient.' },
    ],
  },
  caseArticle: {
    label: 'Case study: article and photos',
    fields: [
      { key: 'summary', label: 'Short intro', type: AREA },
      {
        key: 'body',
        label: 'Article',
        type: AREA,
        rows: 18,
        hint: 'Start a line with ## for a heading and with - for a bullet. Any other line is a paragraph. Leave a blank line between blocks.',
      },
      { key: 'gallery', label: 'Photos', type: IMGS, hint: 'The first 3 photos sit beside the text. The rest show in a grid below.' },
      { key: 'moreHeading', label: 'Heading above the extra photos', type: TEXT },
    ],
  },

  serviceMedia: {
    label: 'Images & video',
    fields: [
      { key: 'heading', label: 'Heading (optional)', type: TEXT },
      { key: 'text', label: 'Text (optional)', type: AREA },
      { key: 'image', label: 'Image', type: IMG },
      { key: 'imageAlt', label: 'Image description (for Google)', type: TEXT },
      { key: 'video', label: 'Video', type: VIDEO },
    ],
  },

  /* ================= HOME PAGE: one section type per block ================= */

  // 1. the two big panels at the top
  homeHero: {
    label: 'Home: Hero (the two big panels)',
    fields: [
      { key: 'expLine1', label: 'Experiential: line 1', type: TEXT },
      { key: 'expLine2', label: 'Experiential: line 2', type: TEXT },
      { key: 'expCta', label: 'Experiential: button label', type: TEXT },
      { key: 'expLink', label: 'Experiential: button link', type: TEXT, hint: 'Example: /experiential-marketing' },
      { key: 'expImage', label: 'Experiential: picture', type: IMG },
      { key: 'expVideo', label: 'Experiential: video (optional, replaces the picture)', type: VIDEO },

      { key: 'digLine1', label: 'Digital: line 1', type: TEXT },
      { key: 'digLine2', label: 'Digital: line 2', type: TEXT },
      { key: 'digCta', label: 'Digital: button label', type: TEXT },
      { key: 'digLink', label: 'Digital: button link', type: TEXT, hint: 'Example: /digital-marketing' },
      { key: 'digImage', label: 'Digital: picture', type: IMG },
      { key: 'digVideo', label: 'Digital: video (optional, replaces the picture)', type: VIDEO },
    ],
  },

  // 2. What we do (two cards)
  homeServices: {
    label: 'Home: What we do (two service cards)',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: What we do' },
      { key: 'heading', label: 'Heading (white part)', type: TEXT, hint: 'Leave empty for: Two Disciplines.' },
      { key: 'accent', label: 'Heading (coloured part)', type: TEXT, hint: 'Leave empty for: One Team. Complete Brand Solutions.' },

      { key: 'c1Name', label: 'Card 1: title', type: TEXT },
      { key: 'c1Text', label: 'Card 1: short text', type: AREA },
      { key: 'c1Photo', label: 'Card 1: background photo', type: IMG },
      {
        key: 'c1Services',
        label: 'Card 1: services list',
        type: AREA,
        rows: 10,
        hint: 'One per line: Service name | /services/slug . Add a new line to add a service, delete a line to remove one.',
      },
      { key: 'c1Button', label: 'Card 1: button label', type: TEXT },
      { key: 'c1Link', label: 'Card 1: button link', type: TEXT, hint: 'Example: /experiential-marketing' },

      { key: 'c2Name', label: 'Card 2: title', type: TEXT },
      { key: 'c2Text', label: 'Card 2: short text', type: AREA },
      { key: 'c2Photo', label: 'Card 2: background photo', type: IMG },
      {
        key: 'c2Services',
        label: 'Card 2: services list',
        type: AREA,
        rows: 10,
        hint: 'One per line: Service name | /services/slug . Add a new line to add a service, delete a line to remove one.',
      },
      { key: 'c2Button', label: 'Card 2: button label', type: TEXT },
      { key: 'c2Link', label: 'Card 2: button link', type: TEXT, hint: 'Example: /digital-marketing' },
    ],
  },

  // 3. Clients
  homeClients: {
    label: 'Home: Our clients (logos)',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Our clients' },
      { key: 'heading', label: 'Heading', type: TEXT, hint: 'Leave empty for: Trusted by teams at' },
      {
        key: 'logos',
        label: 'Client logos',
        type: IMGS,
        hint: 'Upload all logos here, drag to reorder, remove the ones you do not want. Leave empty to keep the current logos. Once you upload, this list replaces the current logos.',
      },
    ],
  },

  // 4. Testimonials
  homeTestimonials: {
    label: 'Home: Testimonials',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Client Voices' },
      { key: 'heading', label: 'Heading', type: TEXT, hint: 'Leave empty for: What our clients say' },
      {
        key: 'items',
        label: 'Testimonials',
        type: AREA,
        rows: 12,
        hint: 'One per line: Name | Role, Company | What they said . Add a line to add a testimonial. Leave empty to keep the current ones.',
      },
    ],
  },

  // 5. Featured work (projects themselves come from the Our Work page)
  homeFeatured: {
    label: 'Home: Featured work',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Selected work' },
      { key: 'heading', label: 'Heading', type: TEXT, hint: 'Leave empty for: Recent projects across both disciplines' },
      { key: 'buttonLabel', label: 'Button label', type: TEXT, hint: 'Leave empty for: View full portfolio' },
      { key: 'buttonLink', label: 'Button link', type: TEXT, hint: 'Leave empty for: /our-work' },
    ],
  },

  // 6. Milestones
  homeMilestones: {
    label: 'Home: Milestones',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Milestones' },
      { key: 'heading', label: 'Heading', type: TEXT, hint: "Leave empty for: Moments we've brought to life" },
      {
        key: 'items',
        label: 'Milestone cards',
        type: AREA,
        rows: 8,
        hint: 'One per line: icon | Type | Title | Venue . Example: bi-trophy | Awards | Lokmat Excellence Awards 2026 | Mumbai. Leave empty to keep the current cards.',
      },
      { key: 'leaderName', label: 'Leader name (shown in bold)', type: TEXT },
      { key: 'note', label: 'Line under the cards', type: AREA, hint: 'Use {name} where the leader name should appear. Leave empty for the original sentence.' },
      { key: 'linkLabel', label: 'Link label', type: TEXT, hint: 'Leave empty for: Explore Our Milestones' },
      { key: 'linkUrl', label: 'Link target', type: TEXT, hint: 'Leave empty for: /milestones' },
    ],
  },

  // 7. Industries served
  homeIndustries: {
    label: 'Home: Industries served',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Industries served' },
      { key: 'heading1', label: 'Heading line 1', type: TEXT, hint: 'Leave empty for: Built for brands' },
      { key: 'heading2', label: 'Heading line 2 (soft colour)', type: TEXT, hint: 'Leave empty for: across industries.' },
      { key: 'text', label: 'Short text', type: AREA },
      { key: 'list', label: 'Industries', type: AREA, rows: 12, hint: 'One per line. Add a line to add an industry. Leave empty to keep the current list.' },
    ],
  },

  // 8. Latest insights
  homeInsights: {
    label: 'Home: Insights (latest articles)',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: 'Leave empty for: Latest insights' },
      { key: 'heading', label: 'Heading', type: TEXT, hint: 'Leave empty for: Latest from Planning Labs' },
      { key: 'buttonLabel', label: 'Button label', type: TEXT, hint: 'Leave empty for: View all insights' },
      { key: 'buttonLink', label: 'Button link', type: TEXT, hint: 'Leave empty for: /insights' },
      {
        key: 'items',
        label: 'Cards (optional)',
        type: AREA,
        rows: 8,
        hint: 'LEAVE EMPTY to show your 3 newest blog articles automatically. Or write up to 3 lines (the first is the big card): Title | Category | Date | Read time | Image | Link | Short text',
      },
    ],
  },

  // 9. Contact call to action
  homeContact: {
    label: 'Home: Contact call to action',
    fields: [
      { key: 'eyebrow', label: 'Small label', type: TEXT, hint: "Leave empty for: Let's talk" },
      { key: 'heading', label: 'Heading', type: TEXT },
      { key: 'text', label: 'Text', type: AREA },
      { key: 'buttonLabel', label: 'Button label', type: TEXT, hint: 'Leave empty for: Send Your Brief' },
      { key: 'buttonLink', label: 'Button link', type: TEXT, hint: 'Leave empty for: /contact' },
      { key: 'phone', label: 'Phone number', type: TEXT, hint: 'Leave empty for: +91 9967253567' },
    ],
  },

  // old single block: kept only so rows you saved earlier do not show "Unknown section".
  // Remove these rows and add the new Home sections above instead.
  homeBlock: {
    label: 'Home block (OLD - remove and use the new Home sections)',
    fields: [
      {
        key: 'block',
        label: 'Which block',
        type: 'select',
        options: [
          ['serviceOverview', 'Services overview'],
          ['clientLogos', 'Client logos'],
          ['testimonials', 'Testimonials'],
          ['featuredWork', 'Featured work'],
          ['milestones', 'Milestones'],
          ['industries', 'Industries'],
          ['latestInsights', 'Latest insights'],
          ['contactCTA', 'Contact call to action'],
        ],
      },
    ],
  },
};