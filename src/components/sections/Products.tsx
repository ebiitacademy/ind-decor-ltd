import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Minimalist Arc Table Lamp",
    category: "Table Lamps",
    image: "/images/lamp.png",
    price: "$249"
  },
  {
    id: 2,
    name: "Emperor Crystal Chandelier",
    category: "Chandeliers",
    image: "/images/chandelier.png",
    price: "$1,299"
  },
  {
    id: 3,
    name: "Vintage Fluted Brass Sconce",
    category: "Wall Sconces",
    image: "/images/sconce.png",
    price: "$189"
  }
];

export default function Products() {
  return (
    <section id="products" className="py-32 bg-[#050505] relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-sm uppercase tracking-[0.2em] text-amber-500 font-semibold mb-3">Shop Local</h2>
          <h3 className="text-4xl md:text-5xl font-outfit font-bold">Signature Collections</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative h-[450px] mb-6 rounded-2xl overflow-hidden bg-neutral-900">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[inset_0_0_50px_rgba(245,158,11,0.2)] transition-opacity duration-500"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{product.category}</p>
                  <h4 className="text-xl font-medium text-white group-hover:text-amber-400 transition-colors">{product.name}</h4>
                </div>
                <p className="text-lg font-outfit text-amber-500">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <button className="px-10 py-4 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all font-semibold tracking-wide">
            View All Showroom Pieces
          </button>
        </div>
      </div>
    </section>
  );
}
