 import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import AccessibilitySection from './components/AccessibilitySection';
import TechnicalSection from './components/TechnicalSection';
import VaccinationSection from './components/VaccinationSection';
import PreventionSection from './components/PreventionSection';
import ImpactSection from './components/ImpactSection';
import OutbreakAlertsSection from './components/OutbreakAlertsSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <Header />

      {/* Hero / Banner Section */}
      <HeroSection />

      {/* Problem and Solution Sections */}
      <ProblemSection />
      <SolutionSection />

      {/* Accessibility Section */}
      <AccessibilitySection />

      {/* Technical Details / Implementation */}
      <TechnicalSection />

      {/* Health Sections */}
      <VaccinationSection />
      <PreventionSection />
      <ImpactSection />

      {/* Alerts and Call to Action */}
      <OutbreakAlertsSection />
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
