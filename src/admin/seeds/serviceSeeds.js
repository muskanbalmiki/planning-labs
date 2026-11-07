import { approachBySlug, serviceSeed } from '../../data/serviceApproach';

export const SERVICE_SEEDS = Object.fromEntries(
  Object.keys(approachBySlug).map((slug) => [`/services/${slug}`, serviceSeed(slug)])
);