export default function QuoteForm({ onScroll }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission - in production, this would connect to a backend or email service
    console.log('Quote form submitted');
    
    // Simple animation feedback
    const submitBtn = document.querySelector('.quote-form-submit-btn');
    if (submitBtn) {
      submitBtn.textContent = 'Thank you! We\'ll be in touch soon.';
      submitBtn.classList.add('bg-green-600', 'hover:bg-green-700');
      submitBtn.classList.remove('btn-primary', 'bg-brand-primary', 'hover:bg-brand-secondary');
    }
  };

  return (
    <section id="quote-form" className="py-20 bg-gradient-to-br from-brand-dark via-brand-dark/95 to-black text-white overflow-hidden">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">Get Your Free Quote</h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Fill out the form below and our team will get back to you within 24 hours with a personalized quote for your door needs.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-10 shadow-2xl border border-white/10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2 text-gray-200">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                placeholder="John Smith"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2 text-gray-200">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder="john@example.com"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-2 text-gray-200">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                placeholder="01535 123456"
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200"
              />
            </div>

            <div>
              <label htmlFor="project-type" className="block text-sm font-medium mb-2 text-gray-200">Project Type</label>
              <select
                id="project-type"
                name="projectType"
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200 appearance-none"
              >
                <option value="" disabled>Select a project type</option>
                <option value="new-door">New Door Installation</option>
                <option value="replacement">Door Replacement</option>
                <option value="maintenance">Maintenance/Repairs</option>
                <option value="consultation">General Consultation</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium mb-2 text-gray-200">Project Details (Optional)</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your project - door size, style preferences, timeline, etc..."
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all duration-200 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="quote-form-submit-btn w-full btn-primary py-4 font-semibold rounded-lg transform hover:scale-[1.02] transition-transform duration-200 bg-brand-primary hover:bg-brand-secondary text-white shadow-lg hover:shadow-brand-primary/30"
            >
              Submit Quote Request
            </button>

            <p className="text-xs text-center text-gray-400 mt-4">
              By submitting this form, you agree to our Privacy Policy. We'll never share your information.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}