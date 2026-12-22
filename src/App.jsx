import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ApproachSection from './components/ApproachSection';
import WorkSection from './components/WorkSection';
import ToolkitSection from './components/ToolkitSection';
import ExperienceSection from './components/ExperienceSection';
import HonorsSection from './components/HonorsSection';
import Footer from './components/Footer';
import CompetitionLightbox from './components/CompetitionLightbox';

export default function App() {
  const [activeDeck, setActiveDeck] = useState(null);

  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <AboutSection />
        <ApproachSection />
        <WorkSection />
        <ToolkitSection />
        <ExperienceSection />
        <HonorsSection onOpenDeck={setActiveDeck} />
      </main>
      <Footer />
      <CompetitionLightbox deck={activeDeck} onClose={() => setActiveDeck(null)} />
    </>
  );
}
