export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-primary to-transparent opacity-90"></div>
        <img 
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1440' height='810' viewBox='0 0 1440 810'%3E%3Cdefs%3E%3ClinearGradient id='a' x1='50%' y1='0%' x2='50%' y2='100%25'%3E%3Cstop offset='0%' stop-color='%23ffffff'%3E%3C/stop%3E%3Cstop offset='100%' stop-color='%239ca3af'%3E%3C/stop%3E%3C/linearGradient%3E%3C/svg%3E"
          alt="Luxury door background" 
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          
          {/* Badge */}
          <div className="inline-block mb-6">
            <span className="bg-brand-secondary/10 text-brand-secondary border border-brand-secondary px-4 py-2 rounded-full text-sm font-medium uppercase tracking-wider">
              ✦ Your Trusted Door Specialists in Castleford, Pontefract & Wakefield ✦
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Premium Doors. <br />
            <span className="text-brand-secondary">Uncompromising Quality.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
            Transform your home with our expertly crafted internal and external doors. 
            Professional installation, exceptional design, lifetime warranty on workmanship.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-primary px-8 py-4 text-lg shadow-lg shadow-brand-secondary/30">
              Get Your Free Quote Today
            </a>
            <a href="#gallery" onClick={() => scrollToSection('gallery')} className="btn-secondary border-white text-white hover:bg-white hover:text-brand-dark px-8 py-4">
              View Our Gallery
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-70">
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 bg-brand-secondary rounded-full"></span>
              <span className="text-gray-400 text-sm font-medium">UK Certified</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 bg-brand-secondary rounded-full"></span>
              <span className="text-gray-400 text-sm font-medium">Fully Insured</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-4 h-4 bg-brand-secondary rounded-full"></span>
              <span className="text-gray-400 text-sm font-medium">5+ Year Warranty</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-brand-secondary" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 14l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none">
        <div className="relative w-[200px] h-[100px] mx-auto">
          <div className="absolute inset-0 bg-brand-secondary/20 rotate-45 translate-y-1/2"></div>
          <div className="absolute inset-0 bg-white/10 -rotate-12 -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    </section>
  );

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => element.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };
}