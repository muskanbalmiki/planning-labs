// SEO rules used for the score, the checklist and the dashboard.
export const len = (s) => (s || '').length;
export const words = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length;

export const checks = (p) => [
  [len(p.metaTitle) >= 30 && len(p.metaTitle) <= 60, 'Meta title is 30–60 characters'],
  [len(p.metaDescription) >= 120 && len(p.metaDescription) <= 160, 'Meta description is 120–160 characters'],
  [!!(p.keywords || '').trim(), 'Focus keyword added'],
  [!!(p.h1 || '').trim(), 'Page heading (H1) added'],
  [words(p.body) >= 100, 'Content has 100+ words'],
  [!!(p.ogImage || '').trim(), 'Share image added'],
 [
  !!(p.keywords || '').trim() &&
  (p.metaTitle || '').toLowerCase().includes(
    (p.keywords || '').trim().toLowerCase()
  ),
  'Keyword is in the meta title'
],
];

export const score = (p) => Math.round((checks(p).filter((c) => c[0]).length / 7) * 100);
export const tone = (n) => (n >= 80 ? 'good' : n >= 40 ? 'mid' : 'low');
export const isChild = (p) => (p.slug || '').startsWith('/services/');
