export default function ExternalDoors({ onScroll }) {
  return (
    <section id="external-doors" className="py-20 bg-brand-dark text-white overflow-hidden">
      <div className="container mx-auto px-4 mb-12 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">External / Upfront Doors</h2>
        <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
          Impress visitors and protect your home with our robust external doors. Designed to withstand the elements while making a striking first impression.
        </p>
      </div>

      <div className="container mx-auto px-4 mb-12">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {['Weather Resistant', 'Advanced Security', 'UV Finished'].map((feature, idx) => (
            <div key={idx} className="text-center p-6 bg-brand-primary/30 rounded-lg">
              <div className="text-4xl mb-4">{['🛡️', '🔒', '🌈'][idx]}</div>
              <h3 className="text-xl font-semibold mb-2">{feature}</h3>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 mb-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="aspect-[3/4] bg-white rounded-lg overflow-hidden shadow-xl flex items-center justify-center relative">
              <svg width="140" height="175" viewBox="0 0 140 175" fill="none">
                <rect x="20" y="60" width="100" height="120" rx="6" fill="#fff"/>
                <path d="M30 80 L70 105 L110 80 Z" fill="#c9a95c"/>
              </svg>
            </div>
          </div>

          {/* Details */}
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl font-serif font-bold mb-4 text-brand-secondary">Premium Security Doors</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Our external doors combine style with substance. Featuring a steel core and multi-point locking system, they offer superior security.
            </p>

            <div className="bg-white/10 rounded-lg p-6 mb-6 max-w-md">
              <h4 className="font-semibold mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-brand-secondary"/> Security Features</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                {['Multi-point lock', 'Anti-bash plate', 'Solid steel core'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2"><Lock className="w-4 h-4"/> {item}</li>
                ))}
              </ul>
            </div>

            <p className="text-gray-300 mb-4">From £179 per door</p>
            <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-secondary border-white text-white hover:bg-white hover:text-brand-dark px-8 py-4 inline-block">Get a Quote</a>
          </div>
        </div>
      </div>

      {/* Styles Grid */}
      <div className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <h3 className="text-2xl font-serif font-bold text-brand-dark mb-8 text-center">External Door Collections</h3>

          <div className="grid md:grid-cols-3 gap-6">
            {['Bronze Security', 'Dark Grey Matte', 'Copper Classic'].map((name, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg overflow-hidden shadow-md card-hover group">
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-800 to-black flex items-center justify-center p-6 relative">
                  <div className={`w-24 h-32 rounded-sm ${idx === 0 ? 'from-amber-700' : idx === 1 ? 'from-gray-700' : 'from-orange-600'} bg-gradient-to-br`}></div>
                </div>
                <div className="p-4 text-center">
                  <h4 className="font-semibold text-gray-900">{name}</h4>
                  <span className="text-sm font-semibold text-brand-primary mt-1 block">From £179</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-secondary border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-4 inline-block">View All External Doors</a>
          </div>
        </div>
      </div>
    </section>
  );

  const scrollToSection = (id) => {
    if (document.getElementById(id)) {
      setTimeout(() => document.getElementById(id).scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };
}