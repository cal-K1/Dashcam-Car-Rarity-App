import { ArrowRight } from 'lucide-react';

export default function InternalDoors({ onScroll }) {
  return (
    <section id="internal-doors" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-12 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-6">
          Internal Doors Collection
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-6">
          Transform your home with our premium internal doors. From classic six-panel designs to modern flat panels, 
          we offer styles and finishes that complement every architectural aesthetic.
        </p>
      </div>

      <div className="container mx-auto px-4 mb-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="order-2 lg:order-1">
            <div className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden shadow-lg flex items-center justify-center">
              <svg width="120" height="150" viewBox="0 0 120 150" fill="none">
                <rect x="20" y="50" width="80" height="90" rx="4" fill="#94a3b8"/>
                <line x1="60" y1="10" x2="60" y2="50" stroke="#475569"/>
                <line x1="30" y1="10" x2="30" y2="50" stroke="#475569"/>
                <line x1="90" y1="10" x2="90" y2="50" stroke="#475569"/>
              </svg>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {['White Oak Finish', 'Six Panel Classic', 'Solid Wood Core'].map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-brand-light text-gray-700 text-sm font-medium rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h3 className="text-2xl font-serif font-bold text-brand-dark mb-4">Classic Six Panel Doors</h3>
            <p className="text-gray-600 mb-6">
              Timeless elegance meets modern functionality. Our six-panel internal doors feature a solid wood core 
              for enhanced stability and sound insulation.
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h4 className="font-semibold text-brand-dark mb-4">Specifications</h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex justify-between"><span>Thickness:</span>25mm (standard)</li>
                <li className="flex justify-between"><span>Finish:</span>Matte / Glossy Available</li>
                <li className="flex justify-between"><span>Hinge Holes:</span>90mm x 63.5mm centers</li>
              </ul>
            </div>

            <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-primary inline-flex items-center gap-2">
              Get a Quote <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-brand-light py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-2xl font-serif font-bold text-brand-dark mb-8 text-center">More Interior Door Collections</h3>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {['Modern Flat Panel', 'Oak Classic', 'Whitener Panel'].map((name, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden card-hover">
                <div className="aspect-[4/5] bg-gray-100 flex items-center justify-center p-6">
                  <svg width="80" height="100" viewBox="0 0 80 100" fill="none">
                    <rect x="2" y="30" width="76" height="70" rx="2" fill={idx === 0 ? '#94a3b8' : idx === 1 ? '#d97706' : '#f1f5f9'}/>
                    <rect x="40" y="10" width="10" height="20" rx="1" fill={idx === 0 ? '#64748b' : idx === 1 ? '#a16207' : '#e2e8f0'}/>
                  </svg>
                </div>
                <div className="p-5">
                  <h4 className="font-semibold text-brand-dark mb-2">{name}</h4>
                  <span className="text-sm font-semibold text-brand-secondary text-lg">From £79</span>
                  <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="block mt-3 text-sm text-gray-500 hover:text-brand-secondary transition-colors">
                    View Details →
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="#quote-form" onClick={() => scrollToSection('quote-form')} className="btn-secondary border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white px-8 py-4 inline-block">
              Discover More Internal Doors
            </a>
          </div>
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