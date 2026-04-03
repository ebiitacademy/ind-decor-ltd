import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Luxurious living room illuminated by exquisite decorative lights"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-outfit mb-6 tracking-tight leading-tight">
          Illuminate Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600 glow-text">
            Masterpiece
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
          Discover a curated collection of premium decorative lighting designed to transform your space into an aesthetic sanctuary.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link 
            href="#products" 
            className="px-8 py-4 rounded-full bg-amber-500 text-black font-semibold text-lg hover:bg-amber-400 transition-all glow-box"
          >
            Explore Collections
          </Link>
          <Link 
            href="#about" 
            className="px-8 py-4 rounded-full glass text-white font-medium text-lg hover:bg-white/10 transition-all"
          >
            Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
