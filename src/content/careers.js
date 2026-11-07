import { jobs } from '../data/jobs';

/*
  Starter text for the Careers page (slug /careers).
  hero       -> heading block at the top
  perks      -> the 3 "why join us" cards (one per line: icon | Title | Text)
  jobList    -> ALL open roles (edited in the admin with a job editor)
  ctaBanner  -> the "Not listed?" block at the bottom
*/
const row = (j) => ({
  id: j.id,
  title: j.title || j.role || j.name || '',
  department: j.department || '',
  location: j.location || '',
  type: j.type || j.employmentType || '',
  experience: j.experience || j.exp || '',
  description: j.summary || j.description || j.about || '',
  applyUrl: j.indeedUrl || '',
});

export default {
  slug: '/careers',
  sections: [
    {
      type: 'hero',
      data: {
        eyebrow: 'Join Planning Labs',
        heading: 'Build brand moments for a living',
        accent: '',
        text: 'Work on experiential and digital briefs side by side, with the people who build them.',
        btn1Label: 'See open roles',
        btn1Link: '',
      },
    },
    {
      type: 'perks',
      data: {
        items: [
          'bi-lightbulb | Cross-discipline work | Move between experiential and digital briefs instead of sitting in one silo.',
          'bi-tools | In-house production | Fabrication, edit and media desks on-site — see your work built, not just briefed.',
          'bi-graph-up-arrow | Real ownership | Client-facing roles from early on, with senior support when you need it.',
        ].join('\n'),
      },
    },
    {
      type: 'jobList',
      data: {
        eyebrow: 'Open roles',
        allLabel: 'All',
        applyLabel: 'Apply on Indeed',
        applyUrl: 'https://profile.indeed.com/?hl=en_IN&co=IN&from=gnav-title-webapp',
        emptyTitle: 'No open roles in this team right now',
        emptyText: "Check another department, or send us your CV and we'll keep it on file.",
        items: JSON.stringify(jobs.map(row)),
      },
    },
    {
      type: 'ctaBanner',
      data: {
        eyebrow: 'Not listed?',
        heading: "Don't see your role? Tell us what you do best.",
        accent: '',
        text: '',
        btn1Label: 'Get in touch',
        btn1Link: '/contact',
      },
    },
  ],
};