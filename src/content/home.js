// /*
//   Starter text for the Home page (slug /).
//   homeHero   -> the two big panels at the top
//   homeBlock  -> one per ready-made block. Their ORDER here is the order on the page.
//                 Move a block up or down, or hide it, in the admin.
// */
// const block = (key, extra = {}) => ({ type: 'homeBlock', data: { block: key, ...extra } });

// export default {
//   slug: '/',
//   sections: [
//     {
//       type: 'homeHero',
//       data: {
//         expLine1: 'Experiential',
//         expLine2: 'Marketing',
//         expCta: 'Explore services',
//         expLink: '/experiential-marketing',
//         expImage: '/images/hero-experiential.webp',
//         expVideo: '',
//         digLine1: 'Digital',
//         digLine2: 'Marketing',
//         digCta: 'Explore services',
//         digLink: '/digital-marketing',
//         digImage: '/images/hero-digital.png',
//         digVideo: '',
//       },
//     },
//     block('serviceOverview'),
//     block('clientLogos'),
//     block('testimonials'),
//     block('featuredWork', {
//       eyebrow: 'Selected work',
//       heading: 'Recent projects across both disciplines',
//       buttonLabel: 'View full portfolio',
//       buttonLink: '/our-work',
//     }),
//     block('milestones'),
//     block('industries'),
//     block('latestInsights'),
//     block('contactCTA'),
//   ],
// };

/*
  Starter content for the Home page (slug /).
  Each Home section has its own type. Their ORDER here is the order on the page.
  Move a section up or down, or hide it, in the admin.
  A field left empty keeps the current text/content on the website.
*/
export default {
  slug: '/',
  sections: [
    {
      type: 'homeHero',
      data: {
        expLine1: 'Experiential',
        expLine2: 'Marketing',
        expCta: 'Explore services',
        expLink: '/experiential-marketing',
        expImage: '/images/hero-experiential.webp',
        expVideo: '',
        digLine1: 'Digital',
        digLine2: 'Marketing',
        digCta: 'Explore services',
        digLink: '/digital-marketing',
        digImage: '/images/hero-digital.png',
        digVideo: '',
      },
    },

    {
      type: 'homeServices',
      data: {
        eyebrow: 'What we do',
        heading: 'Two Disciplines.',
        accent: 'One Team. Complete Brand Solutions.',

        c1Name: 'Experiential Marketing',
        c1Text:
          'Creating meaningful brand experiences through events, activations, exhibitions and immersive experiences.',
        c1Photo: '',
        c1Services: [
          'Events | /services/events',
          'Exhibitions & Stall Design | /services/exhibitions-stall-design',
          'Brand Activations | /services/brand-activations',
          'MICE | /services/mice',
          'Conferences & Product Launches | /services/conferences-product-launches',
          'Employee Engagement | /services/employee-engagement',
          'Outdoor Advertising | /services/outdoor-advertising',
          'Event Production & Fabrication | /services/event-production-fabrication',
        ].join('\n'),
        c1Button: 'Explore Experiential Marketing',
        c1Link: '/experiential-marketing',

        c2Name: 'Digital Marketing',
        c2Text:
          'Building digital experiences and campaigns that connect brands with the audiences that matter.',
        c2Photo: '',
        c2Services: [
          'Social Media Management | /services/social-media-management',
          'Performance Marketing | /services/performance-marketing',
          'SEO | /services/seo',
          'Influencer Marketing | /services/influencer-marketing',
          'Video & Commercial Production | /services/video-commercial-production',
          'Website Development | /services/website-development',
          'Creative Design | /services/creative-design',
          'CGI & Digital Content | /services/cgi-digital-content',
        ].join('\n'),
        c2Button: 'Explore Digital Marketing',
        c2Link: '/digital-marketing',
      },
    },

    {
      type: 'homeClients',
      data: {
        eyebrow: 'Our clients',
        heading: 'Trusted by teams at',
        logos: [], // empty = the current logos; upload here to replace them
      },
    },

    {
      type: 'homeTestimonials',
      data: {
        eyebrow: 'Client Voices',
        heading: 'What our clients say',
        items: '', // empty = the current testimonials. Format: Name | Role | Quote
      },
    },

    {
      type: 'homeFeatured',
      data: {
        eyebrow: 'Selected work',
        heading: 'Recent projects across both disciplines',
        buttonLabel: 'View full portfolio',
        buttonLink: '/our-work',
      },
    },

    {
      type: 'homeMilestones',
      data: {
        eyebrow: 'Milestones',
        heading: "Moments we've brought to life",
        items: '', // empty = the current cards. Format: icon | Type | Title | Venue
        leaderName: '',
        note: '{name}, has been conferred an Honorary Doctorate in recognition of his entrepreneurial contributions to marketing and leadership.',
        linkLabel: 'Explore Our Milestones',
        linkUrl: '/milestones',
      },
    },

    {
      type: 'homeIndustries',
      data: {
        eyebrow: 'Industries served',
        heading1: 'Built for brands',
        heading2: 'across industries.',
        text: 'From real estate to healthcare, we plan every campaign around how each category actually buys.',
        list: '', // empty = the current list. One industry per line
      },
    },

    {
      type: 'homeInsights',
      data: {
        eyebrow: 'Latest insights',
        heading: 'Latest from Planning Labs',
        buttonLabel: 'View all insights',
        buttonLink: '/insights',
        items: '', // empty = your 3 newest blog articles, automatically
      },
    },

    {
      type: 'homeContact',
      data: {
        eyebrow: "Let's talk",
        heading: "Have a Project in Mind? Let's Make It Happen.",
        text: "Planning an event, exhibition, brand activation or digital marketing campaign? Share your requirements with us, and let's explore how Planning Labs can bring your ideas to life.",
        buttonLabel: 'Send Your Brief',
        buttonLink: '/contact',
        phone: '+91 9967253567',
      },
    },
  ],
};