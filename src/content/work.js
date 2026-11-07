import { projects } from '../data/projects';

/*
  Starter text for the Our Work page (slug /our-work).
  hero         -> heading block at the top
  projectGrid  -> ALL project cards (edited in the admin with a project editor and photo upload)
  ctaBanner    -> the "Have a brief?" block at the bottom
*/

// photos of a project: a colour gradient is not a photo, so it is left out
const photosOf = (p) => {
  const list = Array.isArray(p.images) && p.images.length
    ? p.images
    : [p.image || p.img || p.thumbnail || p.cover];
  return list.filter((v) => v && !/gradient\(/.test(v)).join(';');
};

const row = (p) =>
  [
    p.title || p.name || '',
    p.category || '',
    p.industry || '',
    p.year || '',
    p.service || '',
    photosOf(p),
  ].join(' | ');

export default {
  slug: '/our-work',
  sections: [
    {
      type: 'hero',
      data: {
        eyebrow: 'Our work',
        heading: 'Work across experiential and digital, filtered your way',
        accent: '',
        text: 'Pick a discipline or an industry and see only the projects that matter to you.',
      },
    },
    {
      type: 'projectGrid',
      data: { items: projects.map(row).join('\n') },
    },
    {
      type: 'ctaBanner',
      data: {
        eyebrow: 'Next project',
        heading: "Have a brief? Let's plan it.",
        accent: '',
        text: '',
        btn1Label: "Let's talk",
        btn1Link: '/contact',
      },
    },
  ],
};