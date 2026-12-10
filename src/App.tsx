/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BottleneckSection } from './components/BottleneckSection';
import { ClosingSection } from './components/ClosingSection';
import { DemoSection } from './components/DemoSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ScopeSection } from './components/ScopeSection';
import { SolutionSection } from './components/SolutionSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <BottleneckSection />
        <SolutionSection />
        <ScopeSection />
        <DemoSection />
        <ProcessSection />
        <FaqSection />
        <ClosingSection />
      </main>
      <Footer />
    </div>
  );
}
