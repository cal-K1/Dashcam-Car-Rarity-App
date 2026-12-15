export default function ProductGallery({ onScroll }) {
  return (
    <section id="gallery" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 mb-12 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">Door Gallery</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">Browse our extensive collection of interior and exterior doors.</p>
      </div>

      {/* Gallery Grid */}
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-min">
          
          {/* Item 1 - Large Featured */}
          <div className="lg:col-span-2 group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-white flex items-center justify-center p-8">
              <svg width="100" height="125" viewBox="0 0 100 125" fill="none" className="text-gray-400"><rect x="20" y="50" width="60" height="75" rx="3" fill="#fff"/><path d="M25 65 L65 85 L70 65 Z" fill="#94a3b8"/></svg>
            </div>
          </div>

          {/* Item 2 */}
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-gray-800 flex items-center justify-center p-6">
              <svg width="80" height="100" viewBox="0 0 80 100" fill="none"><rect x="25" y="50" width="30" height="50" rx="2" fill="#fff"/><path d="M30 65 L55 75 Z" fill="#c9a95c"/></svg>
            </div>
          </div>

          {/* Item 3 */}
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-gray-100 flex items-center justify-center p-6">
              <svg width="60" height="80" viewBox="0 0 60 80" fill="none"><rect x="30" y="35" width="5" height="45" rx="2" fill="#94a3b8"/><rect x="32" y="40" width="5" height="40" fill="#fff"/></svg>
            </div>
          </div>

          {/* Item 4 - Large Featured */}
          <div className="lg:col-span-2 group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-purple-50 flex items-center justify-center p-8">
              <svg width="100" height="125" viewBox="0 0 100 125" fill="none"><path d="M30 40 h40 v80 h-40 z M25 50 h50 v55 h-50 z" fill="#a855f7"/></svg>
            </div>
          </div>

          {/* Item 5 */}
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-gray-200 flex items-center justify-center p-6">
              <svg width="70" height="90" viewBox="0 0 70 90" fill="none"><rect x="35" y="40" width="10" height="50" rx="2" fill="#fff"/><rect x="38" y="45" width="6" height="45" fill="#94a3b8"/></svg>
            </div>
          </div>

          {/* Item 6 */}
          <div className="group cursor-pointer relative overflow-hidden rounded-lg shadow-lg card-hover transition-transform hover:-translate-y-2">
            <div className="w-full h-full bg-gray-100 flex items-center justify-center p-6">
              <svg width="70" height="90" viewBox="0 0 70 90" fill="none"><rect x="35" y="40" width="15" height="50" rx="2" fill="#e0f2fe"/><path d="M38 55 h25 v20 h-25 z" fill="#64748b"/></svg>
            </div>
          </div>

        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-primary px-8 py-4 inline-block">Get Your Free Quote</a>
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