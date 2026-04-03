import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8 mb-8">
        <div className="md:col-span-2">
          <Link href="/" className="text-2xl font-outfit font-bold tracking-tight glow-text block mb-4">
            IND DECOR<span className="text-amber-500">.</span>
          </Link>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            Premium decorative lighting curations for those who appreciate the intersection of art and illumination.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Explore</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link href="#about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
            <li><Link href="#products" className="hover:text-amber-500 transition-colors">Collections</Link></li>
            <li><Link href="#contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4">Legal</h4>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-amber-500 transition-colors">Terms of Service</Link></li>
            <li><Link href="#" className="hover:text-amber-500 transition-colors">Returns & Refunds</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600">
        <p>&copy; {new Date().getFullYear()} Ind Decor Ltd. All rights reserved.</p>
        <p>Expertly illuminated.</p>
      </div>
    </footer>
  );
}
