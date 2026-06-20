import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Midnight Chronograph',
    price: '$1,299',
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop',
    tag: 'New Arrival'
  },
  {
    id: 2,
    name: 'Suede Envelope Clutch',
    price: '$850',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=600&auto=format&fit=crop',
    tag: 'Best Seller'
  },
  {
    id: 3,
    name: 'Gold Link Bracelet',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
    tag: 'Limited'
  },
  {
    id: 4,
    name: 'Classic Leather Belt',
    price: '$320',
    image: 'https://images.unsplash.com/photo-1624823183546-512c98d4fb98?q=80&w=600&auto=format&fit=crop',
    tag: 'Essential'
  }
];

export default function SignatureCollection() {
  return (
    <section className="py-24 bg-[#F9F9F9] w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#0A0A0A] mb-4">
              SIGNATURE <span className="text-[#D4AF37]">SELECTION</span>
            </h2>
            <p className="font-['Inter'] text-sm text-[#0A0A0A]/60 tracking-widest uppercase">
              Hand-picked precision
            </p>
          </div>
          <button className="hidden md:flex items-center gap-2 font-['Inter'] text-xs uppercase tracking-widest text-[#0A0A0A] hover:text-[#D4AF37] transition-colors border-b border-[#0A0A0A] pb-1">
            View All <ArrowRight size={14} />
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              whileHover={{ y: -10 }}
              className="group bg-[#FFFFFF] border border-[#E5E5E5] overflow-hidden"
            >
              {/* Image Container */}
              <div className="relative h-[400px] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#FFFFFF]/90 px-3 py-1 font-['Inter'] text-[10px] uppercase tracking-widest text-[#0A0A0A]">
                  {product.tag}
                </div>
                
                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-[#0A0A0A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="bg-[#FFFFFF] text-[#0A0A0A] px-6 py-3 font-['Inter'] text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#FFFFFF] transition-all duration-300 flex items-center gap-2">
                    <ShoppingBag size={14} /> Add to Cart
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="font-['Playfair_Display'] text-lg text-[#0A0A0A] mb-1">
                  {product.name}
                </h3>
                <p className="font-['Inter'] text-sm text-[#D4AF37] font-medium">
                  {product.price}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}