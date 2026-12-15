import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InternalDoors from './components/InternalDoors';
import ExternalDoors from './components/ExternalDoors';
import ProductGallery from './components/ProductGallery';
import Testimonials from './components/Testimonials';
import QuoteForm from './components/QuoteForm';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navbar
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onScroll={handleScroll} />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Stats Section - Adds credibility */}
      <section id="stats" className="py-16 bg-brand-dark text-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatCard icon={<StarIcon />} count="25+" label="Years Experience" />
            <StatCard icon={<HandshakeIcon />} count="50K+" label="Projects Completed" />
            <StatCard icon={<ClockIcon />} count="15k+" label="Happy Customers" />
            <StatCard icon={<CheckIcon />} count="100%" label="Satisfaction Rate" />
          </div>
        </div>
      </section>

      {/* Internal Doors Section */}
      <InternalDoors onScroll={handleScroll} />
      
      {/* External/Upfront Doors Section */}
      <ExternalDoors onScroll={handleScroll} />
      
      {/* Product Gallery */}
      <ProductGallery onScroll={handleScroll} />

      {/* Testimonials Section */}
      <Testimonials onScroll={handleScroll} />

      {/* Quote Request Form */}
      <QuoteForm onScroll={handleScroll} />

      {/* Contact Information */}
      <ContactInfo onScroll={handleScroll} />

      {/* Footer */}
      <Footer onScroll={handleScroll} />
    </div>
  );
}

// Sub-components defined within App for cleaner structure
function StatCard({ icon, count, label }) {
  return (
    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="flex flex-col items-center">
        <div className="bg-brand-primary p-4 rounded-full mb-4">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-brand-secondary mb-1">{count}</h3>
        <p className="text-gray-400 text-sm uppercase tracking-wider">{label}</p>
      </div>
    </div>
  );
}

function StarIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function HandshakeIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19.5 16.393a3.75 3.75 0 0 1-.322-4.318l2.41-3.218a1 1 0 0 0-1.19-1.518l-2.41 3.218a10.796 10.796 0 0 0-4.471 4.47L12.01 16l-.02-.02M7.5 6.01L6.01 4.58 5.36 5.18A9.713 9.713 0 0 0 3.05 9.33a2.5 2.5 0 0 0 .727 3.164l2.39-3.218z" />
    </svg>
  );
}

function ClockIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function CheckIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function SectionTitle({ subtitle, title }) {
  return (
    <div className="text-center mb-12">
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <h2 className="section-title">{title}</h2>
    </div>
  );
}

export default App;