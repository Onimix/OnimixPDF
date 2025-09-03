import React from 'react';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import HeroSection from './components/HeroSection';
import FeaturesShowcase from './components/FeaturesShowcase';
import PrivacyAdvantage from './components/PrivacyAdvantage';
import SocialProof from './components/SocialProof';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      
      <main>
        <HeroSection />
        <FeaturesShowcase />
        <PrivacyAdvantage />
        <SocialProof />
        <CallToAction />
      </main>
      
      <Footer />
    </div>
  );
};

export default LandingPage;