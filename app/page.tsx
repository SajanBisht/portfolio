'use client';

import LoadingScreen from '@/components/LoadingScreen';
import ScrollProgress from '@/components/ScrollProgress';
import SpotlightCursor from '@/components/SpotlightCursor';
import Hero from '@/components/Hero';
import About from '@/components/About';
import QuickStats from '@/components/QuickStats';
import Projects from '@/components/Projects';
import JourneyRoad from '@/components/JourneyRoad';
import CompetitiveProgramming from '@/components/CompetitiveProgramming';
import Skills from '@/components/Skills';
import GitHubActivity from '@/components/GitHubActivity';
import CurrentlyBuilding from '@/components/CurrentlyBuilding';
import Experience from '@/components/Experience';
import Resume from '@/components/Resume';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import EasterEgg from '@/components/EasterEgg';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <SpotlightCursor />
      <CommandPalette />
      <EasterEgg />

      {/* Fixed header with theme toggle */}
      <header className="fixed top-4 right-4 z-50 flex items-center gap-3">
        <ThemeToggle />
      </header>

      <main className="relative noise-bg">
        <Hero />
        <About />
        <QuickStats />
        <Projects />
        <JourneyRoad />
        <CompetitiveProgramming />
        <Skills />
        <GitHubActivity />
        <CurrentlyBuilding />
        <Experience />
        <Resume />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
