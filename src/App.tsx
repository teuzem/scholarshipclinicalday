import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import ProgramSection from './components/ProgramSection';
import WhyChooseUs from './components/WhyChooseUs';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';
import LanguageToggle from './components/LanguageToggle';
import ScrollProgress from './components/ScrollProgress';
import BackToTopButton from './components/BackToTopButton';
import MetaUpdater from './components/MetaUpdater';

function App() {
  return (
    <LanguageProvider>
      <MetaUpdater />
      <div className="min-h-screen bg-white font-sans">
        <ScrollProgress />
        <Header />
        <LanguageToggle />
        <main>
          <Hero />
          <ProgramSection />
          <WhyChooseUs />
          <RegistrationForm />
        </main>
        <Footer />
        <BackToTopButton />
      </div>
    </LanguageProvider>
  );
}

export default App;
