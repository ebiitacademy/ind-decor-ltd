export default function About() {
  return (
    <section id="about" className="py-32 relative bg-[#0a0a0a]">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">
        <div>
          <h2 className="text-sm uppercase tracking-[0.2em] text-amber-500 font-semibold mb-3">Our Heritage</h2>
          <h3 className="text-4xl md:text-5xl font-outfit font-bold mb-8 leading-tight">
            Crafting Light, <br />
            Defining Space.
          </h3>
          <p className="text-gray-400 mb-6 text-lg font-light leading-relaxed">
            At Ind Decor Ltd, we believe that lighting is more than just illumination—it is the jewelry of your home. Established with a passion for exquisite design, our local shop curates fixtures that blend timeless elegance with modern innovation.
          </p>
          <p className="text-gray-400 mb-10 text-lg font-light leading-relaxed">
            Every chandelier, sconce, and lamp in our collection is meticulously selected to bring warmth, character, and luxury into your everyday life.
          </p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-3xl font-bold text-white mb-2">Exclusive</p>
              <p className="text-sm text-gray-500 uppercase tracking-widest">Collections</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-2">Premium</p>
              <p className="text-sm text-gray-500 uppercase tracking-widest">Quality</p>
            </div>
          </div>
        </div>
        
        <div className="relative h-[600px] rounded-2xl overflow-hidden glass p-3 ring-1 ring-white/10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-transparent mix-blend-overlay z-10 rounded-xl"></div>
          {/* We use a solid placeholder style here for the about section image or a gradient */}
          <div className="w-full h-full rounded-xl bg-neutral-900 border border-white/5 flex items-center justify-center overflow-hidden relative">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent z-10"></div>
            <div className="w-[120%] h-[120%] absolute top-0 right-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-600/30 via-neutral-900 to-black rounded-xl"></div>
            <div className="z-20 text-center px-6">
              <span className="text-6xl mb-4 block glow-text">✨</span>
              <p className="text-xl font-outfit font-light text-amber-100/80 italic">"Lighting is the architecture of the night."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
