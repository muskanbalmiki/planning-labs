import { caseStudies } from '../../data/caseStudies';

const asText = (v) => (Array.isArray(v) ? v.join('\n') : v || '');

export function buildCaseSeed(cs) {
  return [
    {
      type: 'caseHero',
      data: {
        eyebrow: cs.eyebrow || cs.category || cs.vertical || '',
        heading: cs.title || '',
        client: cs.client || '',
        image: cs.image || '',
      },
    },
    {
      type: 'caseArticle',
      data: {
        summary: cs.summary || cs.intro || cs.excerpt || '',
        body: asText(cs.body || cs.article),
        gallery: asText(cs.gallery || cs.images),
        moreHeading: 'More from the event',
      },
    },
    {
      type: 'ctaBanner',
      data: {
        eyebrow: 'Your turn',
        heading: 'Planning something similar to {client}?',
        accent: '',
        text: '',
        btn1Label: 'Talk to our team',
        btn1Link: '/contact',
      },
    },
  ];
}

export const CASE_SEEDS = Object.fromEntries(
  caseStudies.map((cs) => [`/case-studies/${cs.id}`, buildCaseSeed(cs)])
);