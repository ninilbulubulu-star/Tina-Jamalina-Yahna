/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkModal } from './components/WorkModal';
import type { WorkCategory, WorkItem } from './data/portfolioData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'Semua Karya' | WorkCategory>(
    'Semua Karya'
  );
  const [activeWork, setActiveWork] = useState<WorkItem | null>(null);

  return (
    <div className="min-h-screen bg-[#FFFCFD] text-[#291D21]">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeDivider />
        <AboutSection />
        <SkillsSection onSelectCategory={setSelectedCategory} />
        <PortfolioSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenWork={setActiveWork}
        />
        <ContactSection />
      </main>
      <Footer />
      <WorkModal work={activeWork} onClose={() => setActiveWork(null)} />
    </div>
  );
}
