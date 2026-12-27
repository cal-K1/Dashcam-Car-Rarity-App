import { Star } from 'lucide-react';

export default function Testimonials({ onScroll }) {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      location: "Castleford, UK",
      rating: 5,
      text: "Absolutely thrilled with our new front door! The quality and finish exceeded our expectations. Installation was completed in one day with minimal disruption to our household.",
      avatar: null
    },
    {
      id: 2,
      name: "James Robertson",
      location: "Wakefield, UK",
      rating: 5,
      text: "Professional service from start to finish. The team was polite, efficient, and the new doors transformed our property. Highly recommended!",
      avatar: null
    },
    {
      id: 3,
      name: "Emma Thompson",
      location: "Ponsonby, UK",
      rating: 4,
      text: "Very happy with our replacement doors. The design team helped us choose the perfect style and color that matched our existing decor perfectly.",
      avatar: null
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 mb-12 max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-brand-dark mb-4">What Our Customers Say</h2>
        <p className="text-lg text-gray-700 leading-relaxed max-w-3xl">Hear from our satisfied customers about their door transformation experience.</p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 testimonial-card border border-gray-100"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <Star size={18} className="text-yellow-500 fill-yellow-500 mr-2" />
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-500 fill-yellow-500 ml-1" />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center border-t pt-4 border-gray-100">
                {testimonial.avatar ? (
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                )}
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a href="#contact" onClick={() => scrollToSection('contact')} className="btn-primary inline-block">Get Your Free Quote</a>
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