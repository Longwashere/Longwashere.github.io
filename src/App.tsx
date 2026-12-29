import React, { useEffect, useMemo, useState } from 'react';
import { loadProfile } from './lib/parseProfile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CareerWork } from './components/CareerWork';
import { PersonalProjects } from './components/PersonalProjects';
import { SkillsAndFooter } from './components/SkillsAndFooter';
import { ResumeView } from './components/ResumeView';

export const App: React.FC = () => {
  const profile = useMemo(() => loadProfile(), []);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [showResume, setShowResume] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.location.hash === '#resume';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add('dark');
      localStorage.setItem('lh-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('lh-theme', 'light');
    }
  }, [dark]);

  useEffect(() => {
    const onHashChange = () => {
      setShowResume(window.location.hash === '#resume');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openResume = () => {
    window.history.pushState(null, '', '#resume');
    setShowResume(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const closeResume = () => {
    window.history.pushState(null, '', window.location.pathname);
    setShowResume(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (showResume) {
    return <ResumeView profile={profile} onClose={closeResume} />;
  }

  return (
    <div className="min-h-screen bg-[#fafaf9] text-stone-900 dark:bg-[#111113] dark:text-stone-100">
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenResume={openResume}
        name={profile.contact.name}
      />

      <main>
        <Hero contact={profile.contact} onOpenResume={openResume} />

        {/* Career Companies & Shipped Projects FIRST */}
        <CareerWork
          companies={profile.careerCompanies}
          earlierRoles={profile.earlierRoles}
          education={profile.education}
          onOpenResume={openResume}
        />

        {/* Personal Projects SECOND */}
        <PersonalProjects projects={profile.projects} />

        {/* Clean Stack & Footer */}
        <SkillsAndFooter
          skills={profile.skills}
          contact={profile.contact}
          onOpenResume={openResume}
        />
      </main>
    </div>
  );
};

export default App;
