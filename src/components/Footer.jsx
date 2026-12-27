export default function Footer({ onScroll }) {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">About Door Website</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Specialists in premium door installations across Castleford and surrounding areas. Quality craftsmanship since 1998.
            </p>
            <a href="#" className="text-brand-primary hover:text-white transition-colors duration-200">Learn More →</a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#internal" onClick={(e) => { e.preventDefault(); onScroll?.(); }} className="hover:text-brand-primary transition-colors">Internal Doors</a></li>
              <li><a href="#external" onClick={(e) => { e.preventDefault(); onScroll?.(); }} className="hover:text-brand-primary transition-colors">External Doors</a></li>
              <li><a href="#gallery" onClick={(e) => { e.preventDefault(); onScroll?.(); }} className="hover:text-brand-primary transition-colors">Our Gallery</a></li>
              <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); onScroll?.(); }} className="hover:text-brand-primary transition-colors">Testimonials</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Castleford, WF10 1AA</li>
              <li><a href="tel:01535123456" className="hover:text-brand-primary transition-colors">01535 123456</a></li>
              <li><a href="mailto:info@doorwebsite.co.uk" className="hover:text-brand-primary transition-colors">info@doorwebsite.co.uk</a></li>
              <li>Mon-Fri: 8AM - 5PM</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe for exclusive offers and updates.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-white/10 border border-white/20 rounded px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-brand-primary min-w-0 flex-1" />
              <button type="submit" className="bg-brand-primary hover:bg-brand-primary/90 text-white px-4 py-2 rounded text-sm font-medium transition-colors">Subscribe</button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 my-8"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2024 Door Website. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}