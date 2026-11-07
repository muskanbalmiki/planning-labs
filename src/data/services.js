// Two verticals with their sub-services, matching the sitemap.
export const verticals = {
  experiential: {
    slug: 'experiential-marketing',
    name: 'Experiential Marketing',
    tagline: 'We build moments people remember, and brands people trust.',
    accent: 'signal',
    description:
      'We create and execute corporate events, exhibitions and brand activations that connect businesses with their audiences across India.',
    services: [
      { slug: 'events', name: 'Corporate Events', summary: 'From corporate conferences and product launches to annual celebrations, we plan and execute events that bring people together and reflect your brand.' },
      { slug: 'exhibitions-stall-design', name: 'Exhibitions & Stall Design', summary: 'We design and build custom exhibition stalls that showcase your brand, attract visitors and create meaningful interactions at trade shows and exhibitions.' },
      { slug: 'brand-activations', name: 'Brand Activations & BTL Marketing', summary: 'We create engaging on-ground brand activations, mall campaigns and society activations that connect brands with people and build lasting impressions.' },
      { slug: 'mice', name: 'MICE & Corporate Experiences', summary: 'We plan and manage corporate meetings, incentive programmes, conferences and exhibitions, handling everything from planning and coordination to on-ground execution.' },
      { slug: 'conferences-product-launches', name: 'Conferences & Product Launches', summary: 'We plan and execute corporate conferences, business events and product launches, bringing together creative concepts, technical production and seamless event coordination.' },
      { slug: 'employee-engagement', name: 'Employee Engagement', summary: 'We plan and execute employee engagement activities, corporate town halls, team-building events and office celebrations that bring teams together and strengthen workplace connections.' },
      { slug: 'outdoor-advertising', name: 'Outdoor Advertising & OOH Media', summary: 'We help brands reach audiences through strategic outdoor advertising, including hoardings, transit media and OOH campaigns, with media planning, buying and execution support.' },
      { slug: 'event-production-fabrication', name: 'Event Production & Fabrication', summary: 'We provide event production and fabrication services, including stage setups, sound, lighting, LED screens and AV solutions, with coordinated technical execution from setup to showtime.' },
    ],
  },
  digital: {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    tagline: 'We build growth systems, not just campaigns.',
    accent: 'current',
    description:
      'We help brands grow their online presence through social media, SEO, performance marketing and content strategies focused on business growth.',
    services: [
      { slug: 'social-media-management', name: 'Social Media Management', summary: 'We help brands build a consistent social media presence through content strategy, creative posts, reels, community management and performance tracking.' },
      { slug: 'performance-marketing', name: 'Performance Marketing', summary: 'We plan, manage and optimize Google Ads and Meta Ads campaigns to help businesses reach the right audience, generate quality leads and make better use of their advertising budgets.' },
      { slug: 'seo', name: 'Search Engine Optimization (SEO)', summary: 'We help businesses improve their Google search visibility through keyword research, technical SEO, content optimization and strategies focused on attracting relevant organic traffic.' },
      { slug: 'influencer-marketing', name: 'Influencer Marketing', summary: 'We connect brands with relevant influencers and content creators to build authentic campaigns that engage the right audience and strengthen brand awareness.' },
      { slug: 'video-commercial-production', name: 'Video & Commercial Production', summary: 'We create corporate videos, brand films, commercials and social media content, handling everything from creative concepts and scripting to filming, editing and final production.' },
      { slug: 'website-development', name: 'Website Development', summary: 'We design and develop responsive, user-friendly websites that reflect your brand, deliver a smooth browsing experience and help turn visitors into potential customers.' },
      { slug: 'creative-design', name: 'Creative Design', summary: 'We create brand identities, social media creatives and marketing campaign designs that communicate your message clearly and keep your brand consistent across platforms.' },
      { slug: 'cgi-digital-content', name: 'CGI & Digital Content', summary: 'We create CGI videos, 3D animations and digital content that bring products and brand stories to life through engaging visuals for advertising, product launches and social media.' },
    ],
  },
};

export const getServiceBySlug = (slug) => {
  for (const vertical of Object.values(verticals)) {
    const match = vertical.services.find((s) => s.slug === slug);
    if (match) return { ...match, vertical };
  }
  return null;
};

export const allServices = [
  ...verticals.experiential.services.map((s) => ({ ...s, verticalSlug: verticals.experiential.slug, verticalName: verticals.experiential.name })),
  ...verticals.digital.services.map((s) => ({ ...s, verticalSlug: verticals.digital.slug, verticalName: verticals.digital.name })),
];
