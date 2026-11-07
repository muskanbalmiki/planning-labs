import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ScrollToTop from './components/layout/ScrollToTop';
import IntroSplash from './components/layout/IntroSplash';

import Home from './pages/Home';
import About from './pages/About';
import ServiceRouter from './pages/ServiceRouter';
import OurWork from './pages/OurWork';
import ProjectDetail from './pages/ProjectDetail';
import CaseStudies from './pages/CaseStudies';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import SearchResults from './pages/SearchResults';
import NotFound from './pages/NotFound';
import ExperientialM from './pages/ExperientialM';
import DigitalM from './pages/DigitalM';
import Milestones from './pages/Milestones';
import DynamicPage from './pages/DynamicPage';


import SEO from './components/SEO';
import ChatBot from './components/ChatBot';
import useSeo from './hooks/useSeo';
import useAwayTitle from './hooks/useAwayTitle';

// ---------- admin ----------
import AdminLayout, { RequireAdmin } from './admin/AdminLayout';
import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/pages/Dashboard';
import AllPages from './admin/pages/AllPages';
import PageEditor from './admin/pages/PageEditor';
import Media from './admin/pages/Media';
import Sitemap from './admin/pages/Sitemap';
import Enquiries from './admin/pages/Enquiries';

// placeholder for admin screens that are not built yet
function ComingSoon({ title }) {
  return (
    <>
      <h1>{title}</h1>
      <p className="ad-muted">This screen is coming soon.</p>
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  useSeo();
  useAwayTitle();
  useAwayTitle(undefined, !isAdmin);

  return (
    <div className="d-flex flex-column min-vh-100">
      <IntroSplash />
      <ScrollToTop />
      {!isAdmin && <Header />}

      <main className="flex-grow-1">
        <SEO />
        <Routes>
          {/* ---------- public website ---------- */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services/:slug" element={<ServiceRouter />} />
          <Route path="/experiential-marketing" element={<ExperientialM />} />
          <Route path="/digital-marketing" element={<DigitalM />} />
          <Route path="/our-work" element={<OurWork />} />
          <Route path="/work/:id" element={<ProjectDetail />} />
          <Route path="/milestones" element={<Milestones />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetail />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/search" element={<SearchResults />} />

          {/* ---------- admin (no link anywhere on the site) ---------- */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="pages" element={<AllPages />} />
            <Route path="pages/new" element={<ComingSoon title="New page" />} />
            <Route path="pages/:id" element={<PageEditor />} />
            <Route path="blogs" element={<ComingSoon title="Blogs" />} />
            <Route path="case-studies" element={<ComingSoon title="Case studies" />} />
            <Route path="media" element={<Media />} />
            <Route path="enquiries" element={<Enquiries />} />
            <Route path="settings/:tab" element={<RequireAdmin><ComingSoon title="Site settings" /></RequireAdmin>} />
            <Route path="sitemap" element={<RequireAdmin><Sitemap /></RequireAdmin>} />
            <Route path="users" element={<RequireAdmin><ComingSoon title="Users and roles" /></RequireAdmin>} />
          </Route>

          {/* keep this last */}
          <Route path="*" element={<NotFound />} />
          <Route path="*" element={<DynamicPage />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}
      {!isAdmin && <FloatingActions />}
      {!isAdmin && <ChatBot />}
    </div>
  );
}