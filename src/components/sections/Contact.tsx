export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-[#0a0a0a] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm uppercase tracking-[0.2em] text-amber-500 font-semibold mb-3">Get in Touch</h2>
          <h3 className="text-4xl md:text-5xl font-outfit font-bold mb-8">Visit Our Showroom</h3>
          <p className="text-gray-400 mb-10 text-lg font-light leading-relaxed">
            Experience our lighting collections in person. Our design consultants are ready to help you find the perfect piece to illuminate your space.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Location</h4>
                <p className="text-gray-400">123 Design District Avenue<br/>Metropolis, NY 10001</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              </div>
              <div>
                <h4 className="text-white font-medium mb-1">Email</h4>
                <p className="text-gray-400">hello@inddecor.ltd</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="glass p-8 md:p-10 rounded-2xl relative">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/30 to-transparent rounded-2xl blur opacity-20 pointer-events-none"></div>
          <form className="relative space-y-6">
            <h4 className="text-2xl font-outfit font-semibold text-white mb-6">Send an Inquiry</h4>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
              <input type="text" id="name" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-gray-600" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
              <input type="email" id="email" className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-gray-600" placeholder="john@example.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea id="message" rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all placeholder:text-gray-600 resize-none" placeholder="I'm interested in the Emperor Crystal Chandelier..."></textarea>
            </div>
            <button type="button" className="w-full bg-amber-500 text-black font-semibold py-4 rounded-lg hover:bg-amber-400 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
