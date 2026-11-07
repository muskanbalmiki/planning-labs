import Hero from '../components/home/Hero';
import ServiceOverview from '../components/home/ServiceOverview';
import ClientLogos from '../components/home/ClientLogos';
import Testimonials from '../components/home/Testimonials';
import FeaturedWork from '../components/home/FeaturedWork';
import Industries from '../components/home/Industries';
import LatestInsights from '../components/home/LatestInsights';
import ContactCTA from '../components/home/ContactCTA';
import MilestonesPreview from '../components/home/MilestonesPreview';
import usePageSections from './usePageSections';
import { RENDER } from './DynamicPage';

/*
  The Home page is built from the sections of the page "/" in the admin.
  Every Home section has its own type, with its own fields:
    homeHero, homeServices, homeClients, homeTestimonials, homeFeatured,
    homeMilestones, homeIndustries, homeInsights, homeContact
  Move or hide a section in the admin to change the page order.
  Any other section type (text, images, video...) is drawn where you put it.
  Until the admin content loads (or if the server is off), the original order below is used.
*/
const BY_TYPE = {
  homeServices: ServiceOverview,
  homeClients: ClientLogos,
  homeTestimonials: Testimonials,
  homeFeatured: FeaturedWork,
  homeMilestones: MilestonesPreview,
  homeIndustries: Industries,
  homeInsights: LatestInsights,
  homeContact: ContactCTA,
};

// old "homeBlock" rows (saved before the sections were split) still draw their block
const OLD_BLOCKS = {
  serviceOverview: ServiceOverview,
  clientLogos: ClientLogos,
  testimonials: Testimonials,
  featuredWork: FeaturedWork,
  milestones: MilestonesPreview,
  industries: Industries,
  latestInsights: LatestInsights,
  contactCTA: ContactCTA,
};

// original order of the page
const DEFAULT_ORDER = [
  ServiceOverview,
  ClientLogos,
  Testimonials,
  FeaturedWork,
  MilestonesPreview,
  Industries,
  LatestInsights,
  ContactCTA,
];

export default function Home() {
  const saved = usePageSections('/');

  // nothing saved yet: the original page
  if (!saved) {
    return (
      <>
        <Hero />
        {DEFAULT_ORDER.map((Block, i) => (
          <Block key={i} />
        ))}
      </>
    );
  }

  return (
    <>
      {saved.map((s, i) => {
        const d = s.data || {};
        const key = s.id || i;

        if (s.type === 'homeHero') return <Hero key={key} data={d} />;

        if (BY_TYPE[s.type]) {
          const Block = BY_TYPE[s.type];
          return <Block key={key} data={d} />;
        }

        if (s.type === 'homeBlock') {
          const Block = OLD_BLOCKS[d.block];
          return Block ? <Block key={key} data={d} /> : null;
        }

        if (RENDER[s.type]) {
          // any other section is drawn by the shared renderer
          return (
            <div key={key} className="pab-page" style={{ display: 'contents' }}>
              {RENDER[s.type](d, key)}
            </div>
          );
        }
        return null;
      })}
    </>
  );
}