import React, { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { FloatingNav } from '@/components/Navigation/FloatingNav';
import { LiveStatus } from '@/components/ui/LiveStatus';
import { Navbar } from '@/components/Navigation/Navbar';
import { Footer } from '@/components/Navigation/Footer';
import { Spotlight } from '@/components/ui/Spotlight';
import { MusicPlayer } from '@/components/ui/MusicPlayer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { BackToTop, CursorRing, ScrollProgress } from '@/components/ui/PageChrome';

// The home page is the landing page and holds the LCP element: bundle it with the app
// instead of fetching it as a second chunk after the main bundle
import { Home } from '@/pages/Home';

// Layout & Core
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { useAnalytics } from '@/hooks/useAnalytics';
import { useIdle } from '@/hooks/useIdle';
import { isTypingTarget } from '@/lib/utils';

// Overlays nobody needs for the first paint — mounted once the browser is idle.
// (Terminal / CommandPalette register their own keyboard shortcuts on mount.)
const CommandPalette = React.lazy(() => import('@/components/CommandPalette').then(m => ({ default: m.CommandPalette })));
const TerminalOverlay = React.lazy(() => import('@/components/Terminal/TerminalOverlay').then(m => ({ default: m.TerminalOverlay })));
const LiveChat = React.lazy(() => import('@/components/ui/LiveChat').then(m => ({ default: m.LiveChat })));
const MatrixRain = React.lazy(() => import('@/components/Terminal/MatrixRain').then(m => ({ default: m.MatrixRain })));

// Lazy loaded Pages

const Projects = React.lazy(() => import('@/pages/Projects').then(m => ({ default: m.Projects })));
const ProjectDetail = React.lazy(() => import('@/pages/ProjectDetail').then(m => ({ default: m.ProjectDetail })));
const Blogs = React.lazy(() => import('@/pages/Blogs').then(m => ({ default: m.Blogs })));
const ResumeViewer = React.lazy(() => import('@/pages/ResumeViewer').then(m => ({ default: m.ResumeViewer })));
const NotFound = React.lazy(() => import('@/pages/NotFound').then(m => ({ default: m.NotFound })));

// Lazy loaded Admin Routes
const AdminLogin = React.lazy(() => import('@/pages/Admin/AdminLogin').then(m => ({ default: m.AdminLogin })));
const AdminLayout = React.lazy(() => import('@/components/Layout/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminDashboard = React.lazy(() => import('@/pages/Admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const AdminMessages = React.lazy(() => import('@/pages/Admin/AdminMessages').then(m => ({ default: m.AdminMessages })));
const AdminProjects = React.lazy(() => import('@/pages/Admin/AdminProjects').then(m => ({ default: m.AdminProjects })));
const AdminBlogs = React.lazy(() => import('@/pages/Admin/AdminBlogs').then(m => ({ default: m.AdminBlogs })));
const AdminSEO = React.lazy(() => import('@/pages/Admin/AdminSEO').then(m => ({ default: m.AdminSEO })));
const AdminSystem = React.lazy(() => import('@/pages/Admin/AdminSystem').then(m => ({ default: m.AdminSystem })));

// Loading Fallback
const PageLoader = () => (
  <div className="min-h-[70vh] flex items-center justify-center w-full">
    <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  useAnalytics();
  const idle = useIdle();
  const [showMatrix, setShowMatrix] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    let typed = '';
    const target = 'matrix';
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.key || isTypingTarget(e.target)) return;
      typed +=e.key.toLowerCase();
      if (typed.length > target.length) {
        typed = typed.slice(typed.length - target.length);
      }
      if (typed === target) {
        setShowMatrix(prev => !prev);
        typed = '';
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const isResumePage = location.pathname === '/resume';
  const isAdminRoute = location.pathname.startsWith('/admin') || location.pathname === '/aadminsecret';
  const hidePublicUI = isResumePage || isAdminRoute;

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary selection:text-white flex flex-col overflow-x-hidden w-full">
      <ScrollToTop />
      {!hidePublicUI && <FloatingNav />}
      {idle && (
        <Suspense fallback={null}>
          {!hidePublicUI && <LiveChat />}
          {!isAdminRoute && <CommandPalette />}
          {!isAdminRoute && <TerminalOverlay />}
        </Suspense>
      )}
      {!hidePublicUI && <Spotlight />}
      {!hidePublicUI && <ScrollProgress />}
      {!hidePublicUI && <BackToTop />}
      {!hidePublicUI && <CursorRing />}
      {!hidePublicUI && (
        // Bottom-left dock: music + "N viewing now" in one place (they used to float separately)
        <div className="fixed z-[90] bottom-24 left-4 md:bottom-6 md:left-6 lg:left-8 flex items-center gap-2">
          <MusicPlayer />
          <LiveStatus />
        </div>
      )}
      {/* MobileFAB removed: it overlapped the bottom nav on phones and the LiveChat button on
          tablets, and duplicated both (same icon as LiveChat, same target as the nav's Mail item). */}
      
      {!hidePublicUI && <Navbar />}

      {/* At least a screen tall, so the footer starts off-screen and doesn't jump down
          (a layout shift) when a lazy page finishes loading */}
      <div className="flex-1 min-h-[100svh]">
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<ResumeViewer />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/blogs" element={<Blogs />} />
              
              {/* Catch-all 404 Route */}
              <Route path="*" element={<NotFound />} />
              
              {/* Secret Admin Route */}
              <Route path="/aadminsecret" element={<AdminLogin />} />

              {/* Protected Admin Routes */}
              <Route path="/admin" element={<ProtectedRoute />}>
                {/* Bare /admin used to render an empty layout */}
                <Route index element={<Navigate to="/admin/dashboard" replace />} />
                <Route element={<AdminLayout />}>
                  <Route path="dashboard" element={<AdminDashboard />} />
                  <Route path="messages" element={<AdminMessages />} />
                  <Route path="projects" element={<AdminProjects />} />
                  <Route path="blogs" element={<AdminBlogs />} />
                  <Route path="seo" element={<AdminSEO />} />
                  <Route path="system" element={<AdminSystem />} />
                </Route>
              </Route>
            </Routes>
          </Suspense>
        </AnimatePresence>
      </div>

      {!hidePublicUI && <Footer />}
      
      {showMatrix && (
        <div className="fixed inset-0 z-[99999] pointer-events-none mix-blend-screen opacity-75">
          <Suspense fallback={null}>
            <MatrixRain onComplete={() => setShowMatrix(false)} />
          </Suspense>
        </div>
      )}
    </div>
  );
}

export default App;
