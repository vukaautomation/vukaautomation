/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactAndTrustSection } from './components/ContactAndTrustSection';
import { DisconnectedSilosSection } from './components/DisconnectedSilosSection';
import { EngineHubSection } from './components/EngineHubSection';
import { EnterpriseCoreSection } from './components/EngineSuiteSection';
import { FaqAndFounderSection } from './components/FaqAndFounderSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IndustriesAndToolsSection } from './components/IndustriesAndToolsSection';
import { PhotoBand } from './components/PhotoBand';
import { ProblemsSection } from './components/ProblemsSection';
import { ProcessAndInsightsSection } from './components/ProcessAndInsightsSection';
import { RockieChatWidget } from './components/RockieChatWidget';
import { StartHereSection } from './components/StartHereSection';
import { WhyVukaStrip } from './components/WhyVukaStrip';

export default function App() {
  const [selectedHubEngine, setSelectedHubEngine] = useState<string>('leadflow');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 82;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#1A2530] antialiased">
      <Header onNavigate={scrollToSection} />

      <main>
        <Hero onSeeHowItWorks={() => scrollToSection('contact')} />

        <WhyVukaStrip />

        <ProblemsSection />

        <DisconnectedSilosSection />

        <PhotoBand
          id="vuka-band-solutions"
          src="/assets/aistudio/pexels-karola-g-7876674_546754d0.jpg"
          alt="Operations team reviewing financial metrics and growth charts"
          contain
          objectPositionClass="object-[50%_28%]"
        />

        <EngineHubSection
          selectedEngineId={selectedHubEngine}
          onSelectEngine={setSelectedHubEngine}
        />

        <IndustriesAndToolsSection />

        <EnterpriseCoreSection />

        <PhotoBand
          id="vuka-band-process"
          src="/assets/aistudio/pexels-jakubzerdzicki-36496927_5fdd2adf.jpg"
          alt="Developer workstation showing custom Python automation code"
          contain
        />

        <ProcessAndInsightsSection />

        <StartHereSection />

        <FaqAndFounderSection />

        <ContactAndTrustSection />
      </main>

      <RockieChatWidget />
    </div>
  );
}
