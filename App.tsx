
import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BenefitsSection from './components/BenefitsSection';
import BeforeAfterSection from './components/BeforeAfterSection';
import ScienceSection from './components/ScienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import CTAButton from './components/CTAButton';

const App: React.FC = () => {
  return (
    <div className="bg-white text-gray-800 font-sans antialiased">
      <Header />
      <main>
        <HeroSection />
        <div id="benefits">
          <BenefitsSection />
        </div>
        <div id="results">
          <BeforeAfterSection />
        </div>
        <div id="science">
          <ScienceSection />
        </div>
        <div id="testimonials">
          <TestimonialsSection />
        </div>
      </main>
      <section id="order-now" className="py-16 sm:py-24 bg-brand-green-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-green-900 mb-6">Ready to Transform Your Body?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of satisfied customers who have achieved their weight loss goals with BYCosmetics. Order now and take the first step towards a healthier, more confident you.
          </p>
          <CTAButton />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default App;
