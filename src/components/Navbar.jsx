import { useState } from 'react';
import { Menu, X, Phone, MapPin, ChevronDown } from 'lucide-react';

export default function Navbar({ onScroll }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handle hamburger menu close when clicking outside
  const handleOutsideClick = (e) => {
    if (!e.target.closest('.navbar-trigger') && !e.target.closest('.mobile-menu')) {
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${onScroll ? 'bg-brand-dark shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
      <div className="container mx-auto px-4">
        {/* Mobile Menu */}
        <div 
          className={`mobile-menu fixed top-full left-0 w-full h-screen bg-brand-dark transition-transform duration-300 flex flex-col items-center justify-center ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}
        >
          {/* Close Button */}
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 text-white hover:text-brand-secondary transition-colors">
            <X size={32} />
          </button>

          {/* Navigation Links - Hamburger Menu */}
          <ul className="space-y-8 text-center">
            <li><a href="#home" onClick={() => { setIsMenuOpen(false); scrollToSection('home'); }} className="text-white text-xl font-medium hover:text-brand-secondary transition-colors">Home</a></li>
            <li><a href="#internal-doors" onClick={() => { setIsMenuOpen(false); scrollToSection('internal-doors'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">Internal Doors</a></li>
            <li><a href="#external-doors" onClick={() => { setIsMenuOpen(false); scrollToSection('external-doors'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">External Doors</a></li>
            <li><a href="#gallery" onClick={() => { setIsMenuOpen(false); scrollToSection('gallery'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">Gallery</a></li>
            <li><a href="#testimonials" onClick={() => { setIsMenuOpen(false); scrollToSection('testimonials'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">Testimonials</a></li>
            <li><a href="#quote-form" onClick={() => { setIsMenuOpen(false); scrollToSection('quote-form'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">Get Quote</a></li>
            <li><a href="#contact" onClick={() => { setIsMenuOpen(false); scrollToSection('contact'); }} className="text-gray-300 text-lg font-medium hover:text-brand-secondary transition-colors">Contact Us</a></li>
          </ul>

          {/* CTA Button - Hamburger Menu */}
          <div className="mt-12">
            <a href="#quote-form" onClick={() => { setIsMenuOpen(false); scrollToSection('quote-form'); }} className="btn-primary text-lg px-8 py-4">Get Your Free Quote</a>
          </div>
        </div>

        {/* Navigation Links - Desktop */}
        <ul className="hidden md:flex items-center justify-between navbar-trigger">
          <div className="flex items-center space-x-12">
            <a href="#home" onClick={() => { scrollToSection('home'); setIsMenuOpen(false); }} className="text-white text-xl font-bold tracking-wide hover:text-brand-secondary transition-colors cursor-pointer">Castleford</a>
            <div className="space-x-8">
              {['Home', 'Internal Doors', 'External Doors', 'Gallery'].map((item) => (
                <li key={item}><a href={`#${item.toLowerCase().replace(' ', '-').replace(/([a-z])([A-Z])/g, '$1-$2')}`} onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))} className="text-gray-300 text-sm font-medium hover:text-brand-secondary transition-colors">{item}</a></li>
              ))}
            </div>
          </div>

          {/* Contact Info - Desktop */}
          <div className="flex items-center space-x-6">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-xs text-gray-400 uppercase tracking-wider mb-1">Call Us</span>
              <a href="tel:+441535417082" className="text-white font-semibold hover:text-brand-secondary transition-colors flex items-center gap-1"><Phone size={14} /> 01535 417082</a>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white hover:text-brand-secondary transition-colors">{isMenuOpen ? <X size={32} /> : <Menu size={32} />}</button>
        </ul>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-primary text-sm px-6 py-2 animate-fade-in">Get Free Quote</a>
        </div>
      </div>
    </nav>
  );

  // Helper function for smooth scrolling
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };
}