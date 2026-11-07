import { caseStudies } from '../data/caseStudies';

/*
  Starter text for the Case Studies page (slug /case-studies).
  hero       -> heading block at the top of the list page
  caseGrid   -> ALL case studies. Each one holds its card AND its detail page.
                The detail page text (article, photos...) is filled in from data/caseStudies.js
                until you change it in the admin.
*/
const card = (c) => ({
  id: c.id,
  vertical: c.vertical || '',
  title: c.title || '',
  text: c.challenge || '',
  image: c.image || '',
  cover: c.cover || '',
});

export default {
  slug: '/case-studies',
  sections: [
    {
      type: 'hero',
      data: {
        eyebrow: 'Case studies',
        heading: 'The brief, the approach, the numbers',
        accent: '',
        text: 'A closer look at how we planned, built and measured some of our projects.',
      },
    },
    {
      type: 'caseGrid',
      data: {
        allLabel: 'All',
        items: JSON.stringify(caseStudies.map(card)),
        ctaEyebrow: 'Your turn',
        ctaHeading: 'Planning something similar to {client}?',
        ctaButton: 'Talk to our team',
        ctaLink: '/contact',
      },
    },
  ],
};