import React, { useEffect, useMemo, useState } from 'react';
import { loadProfile } from './lib/parseProfile';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CareerWork } from './components/CareerWork';
import { PersonalProjects } from './components/PersonalProjects';
import { SkillsAndFooter } from './components/SkillsAndFooter';

export const App: React.FC = () => {
  const profile = useMemo(() => loadProfile(), []);
  const [dark, setDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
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

  return (
    <div className="min-h-screen bg-[#fafaf9] text-stone-900 dark:bg-[#111113] dark:text-stone-100">
      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        name={profile.contact.name}
      />

      <main>
        <Hero contact={profile.contact} />

        {/* Career Companies & Shipped Projects FIRST */}
        <CareerWork
          companies={profile.careerCompanies}
          earlierRoles={profile.earlierRoles}
          education={profile.education}
        />

        {/* Personal Projects SECOND */}
        <PersonalProjects projects={profile.projects} />

        {/* Clean Stack & Footer */}
        <SkillsAndFooter skills={profile.skills} contact={profile.contact} />
      </main>
    </div>
  );
};

export default App;
