import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@/hooks/useTheme';
import { UIStateProvider } from '@/hooks/useUIState';
import { AssistantProvider } from '@/hooks/useAssistant';
import { MotionProvider } from '@/components/motion/MotionPrimitives';
import { Layout } from '@/components/layout/Layout';
import { HomePage } from '@/pages/HomePage';

const AboutPage = lazy(() =>
  import('@/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ExperiencePage = lazy(() =>
  import('@/pages/ExperiencePage').then((m) => ({ default: m.ExperiencePage }))
);
const ProjectsPage = lazy(() =>
  import('@/pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const ServicesPage = lazy(() =>
  import('@/pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const ContactPage = lazy(() =>
  import('@/pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const BookPage = lazy(() =>
  import('@/pages/BookPage').then((m) => ({ default: m.BookPage }))
);
const ResumePage = lazy(() =>
  import('@/pages/ResumePage').then((m) => ({ default: m.ResumePage }))
);
const AssistantPage = lazy(() =>
  import('@/pages/AssistantPage').then((m) => ({ default: m.AssistantPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="space-y-4 animate-pulse motion-reduce:animate-none">
        <div className="h-4 w-28 rounded bg-[var(--elevated)]" />
        <div className="h-9 w-72 rounded bg-[var(--elevated)]" />
        <div className="h-4 w-full max-w-xl rounded bg-[var(--nested)]" />
      </div>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <UIStateProvider>
          <AssistantProvider>
            <BrowserRouter>
              <Layout>
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/experience" element={<ExperiencePage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/book" element={<BookPage />} />
                    <Route path="/resume" element={<ResumePage />} />
                    <Route path="/ai" element={<AssistantPage />} />
                    <Route path="/assistant" element={<AssistantPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </Layout>
            </BrowserRouter>
          </AssistantProvider>
        </UIStateProvider>
      </MotionProvider>
    </ThemeProvider>
  );
}

export default App;
