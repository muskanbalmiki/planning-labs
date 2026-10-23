// import { Routes, Route, useLocation } from 'react-router-dom';
// import Header from './components/layout/Header';
// import Footer from './components/layout/Footer';
// import FloatingActions from './components/layout/FloatingActions';
// import ScrollToTop from './components/layout/ScrollToTop';

// import Home from './pages/Home';
// import About from './pages/About';
// import ServiceRouter from './pages/ServiceRouter';
// import OurWork from './pages/OurWork';
// import ProjectDetail from './pages/ProjectDetail';
// import CaseStudies from './pages/CaseStudies';
// import CaseStudyDetail from './pages/CaseStudyDetail';
// import Insights from './pages/Insights';
// import InsightDetail from './pages/InsightDetail';
// import Careers from './pages/Careers';
// import Contact from './pages/Contact';
// import SearchResults from './pages/SearchResults';
// import NotFound from './pages/NotFound';
// import ExperientialM from './pages/ExperientialM';
// import DigitalM from './pages/DigitalM';

// import AdminLayout from './pages/admin/AdminLayout';
// import AdminLogin from './pages/admin/AdminLogin';
// import AdminDashboard from './pages/admin/AdminDashboard';
// import AdminMedia from './pages/admin/AdminMedia';
// import AdminContent from './pages/admin/AdminContent';
// import SEO from './components/SEO';

// export default function App() {
//   const { pathname } = useLocation();
//   const isAdmin = pathname.startsWith('/admin');

//   return (
//     <div className="d-flex flex-column min-vh-100">
//       <ScrollToTop />
//       {!isAdmin && <Header />}

//       <main className="flex-grow-1">
//         <SEO />
//         <Routes>
//           {/* ---------- public website ---------- */}
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />

//           {/* Handles both vertical landing pages and individual sub-service pages */}
//           <Route path="/services/:slug" element={<ServiceRouter />} />

//           <Route path="/experiential-marketing" element={<ExperientialM />} />
//           <Route path="/digital-marketing" element={<DigitalM />} />

//           <Route path="/our-work" element={<OurWork />} />
//           <Route path="/work/:id" element={<ProjectDetail />} />

//           <Route path="/case-studies" element={<CaseStudies />} />
//           <Route path="/case-studies/:id" element={<CaseStudyDetail />} />

//           <Route path="/insights" element={<Insights />} />
//           <Route path="/insights/:slug" element={<InsightDetail />} />

//           <Route path="/careers" element={<Careers />} />

//           <Route path="/contact" element={<Contact />} />
//           <Route path="/search" element={<SearchResults />} />

//           {/* ---------- admin (no link anywhere on the site) ---------- */}
//           <Route path="/admin/login" element={<AdminLogin />} />
//           <Route path="/admin" element={<AdminLayout />}>
//             <Route index element={<AdminDashboard />} />
//             <Route path="media" element={<AdminMedia />} />
//             <Route path="content" element={<AdminContent />} />
//           </Route>

//           {/* keep this last */}
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </main>

//       {!isAdmin && <Footer />}
//       {!isAdmin && <FloatingActions />}
//     </div>
//   );
// }


// NEW APP.JSX FILE ACCORIDNG TO THE NEW ADMIN PANEL WAS
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ScrollToTop from './components/layout/ScrollToTop';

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

// ---------- new admin ----------
import AdminLayout from './admin/AdminLayout';
import AdminLogin from './admin/AdminLogin';
import Dashboard from './admin/pages/Dashboard';
import AllPages from './admin/pages/AllPages';
import PageEditor from './admin/pages/PageEditor';
import Media from './admin/pages/Media';
import Sitemap from './admin/pages/Sitemap';

import SEO from './components/SEO';
import useSeo from "./hooks/useSeo";
import ChatBot from './components/ChatBot';
import Enquiries from './admin/pages/Enquiries';
import Milestones from './pages/Milestones';

import useAwayTitle from "./hooks/useAwayTitle";
import IntroSplash from './components/layout/IntroSplash';


export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  useSeo();
  useAwayTitle();
  useAwayTitle(undefined, !isAdmin);

  return (
    <div className="d-flex flex-column min-vh-100">
      <IntroSplash/>
      <ScrollToTop />
      {!isAdmin && <Header />}
      

      <main className="flex-grow-1">
        
        <SEO />
        <Routes>
          {/* ---------- public website ---------- */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Handles both vertical landing pages and individual sub-service pages */}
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
            <Route path="pages/:id" element={<PageEditor />} />
            <Route path="media" element={<Media />} />
            <Route path="enquiries" element={<Enquiries/>} />
            <Route path="sitemap" element={<Sitemap />} />
          </Route>

          {/* keep this last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {!isAdmin && <Footer />}
      {!isAdmin && <FloatingActions />}
      {!isAdmin && <ChatBot />}
    </div>
  );
}