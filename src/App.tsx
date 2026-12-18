import { MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useTheme } from './hooks/useTheme';
import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { MeshDriftShader } from './components/MeshDriftShader';
import { Navbar } from './components/Navbar';
import { ProblemSolving } from './components/ProblemSolving';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { BackToTop, CustomCursor, PageLoader } from './components/ui/MotionPrimitives';

const SECTION_IDS = portfolioData.navLinks.map((link) => link.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS, 'home');

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-text-on)]"
      >
        Skip to main content
      </a>

      <PageLoader />
      <CustomCursor />

      <div className="relative min-h-dvh text-[var(--text-primary)]">
        <MeshDriftShader />

        <div className="relative z-10">
          <Navbar
            activeSection={activeSection}
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <ProblemSolving />
            <Journey />
            <Certifications />
            <Contact />
          </main>

          <Footer />
          <BackToTop />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
