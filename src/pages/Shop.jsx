import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const allProducts = [
  { id: 1, name: 'Midnight Chrono', category: 'Watches', price: '1299', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop' },
  { id: 2, name: 'Silver Heritage', category: 'Watches', price: '1599', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop' },
  { id: 3, name: 'Gold Precision', category: 'Watches', price: '2100', image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=600&auto=format&fit=crop' },
  { id: 4, name: 'Aviator Pro', category: 'Watches', price: '950', image: 'https://images.unsplash.com/photo-1606587363945-2453801124d3?q=80&w=600&auto=format&fit=crop' },
  { id: 5, name: 'Classic Analog', category: 'Watches', price: '750', image: 'https://images.unsplash.com/photo-1508057198894-247f63ef462d?q=80&w=600&auto=format&fit=crop' },
  { id: 6, name: 'Eclipse Noir', category: 'Watches', price: '1850', image: 'https://images.unsplash.com/photo-1533135540306-61019685122a?q=80&w=600&auto=format&fit=crop' },
  { id: 7, name: 'Titanium Sport', category: 'Watches', price: '1100', image: 'https://images.unsplash.com/photo-1495856458515-0637f85db117?q=80&w=600&auto=format&fit=crop' },
  { id: 8, name: 'Royal Steel', category: 'Watches', price: '2400', image: 'https://images.unsplash.com/photo-1622434641558-755768220f18?q=80&w=600&auto=format&fit=crop' },
  { id: 9, name: 'Vintage Leather', category: 'Watches', price: '600', image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b9264?q=80&w=600&auto=format&fit=crop' },
  { id: 10, name: 'Lunar Phase', category: 'Watches', price: '2900', image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=600&auto=format&fit=crop' },
  { id: 11, name: 'Suede Envelope', category: 'Handbags', price: '850', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop' },
  { id: 12, name: 'Parisian Tote', category: 'Handbags', price: '1200', image: 'https://images.unsplash.com/photo-1590874103328-e638a6f3e74f?q=80&w=600&auto=format&fit=crop' },
  { id: 13, name: 'Structured Cross', category: 'Handbags', price: '950', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop' },
  { id: 14, name: 'Mini Satchel', category: 'Handbags', price: '700', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop' },
  { id: 15, name: 'The Weekender', category: 'Handbags', price: '1500', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop' },
  { id: 16, name: 'Croco Print', category: 'Handbags', price: '1100', image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop' },
  { id: 17, name: 'Leather Bucket', category: 'Handbags', price: '900', image: 'https://images.unsplash.com/photo-1605733160314-4fd7ede4c458?q=80&w=600&auto=format&fit=crop' },
  { id: 18, name: 'Urban Clutch', category: 'Handbags', price: '550', image: 'https://images.unsplash.com/photo-1581103956979-96128cfb83c2?q=80&w=600&auto=format&fit=crop' },
  { id: 19, name: 'Evening Velvet', category: 'Handbags', price: '650', image: 'https://images.unsplash.com/photo-1622560480654-d9f2140b4716?q=80&w=600&auto=format&fit=crop' },
  { id: 20, name: 'Signature Tote', category: 'Handbags', price: '1300', image: 'https://images.unsplash.com/photo-1591561954555-674955a81498?q=80&w=600&auto=format&fit=crop' },
  { id: 21, name: 'Gold Link', category: 'Bracelets', price: '450', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop' },
  { id: 22, name: 'Silver Cuff', category: 'Bracelets', price: '350', image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600&auto=format&fit=crop' },
  { id: 23, name: 'Diamond Tennis', category: 'Bracelets', price: '2500', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb78c781?q=80&w=600&auto=format&fit=crop' },
  { id: 24, name: 'Beaded Onyx', category: 'Bracelets', price: '200', image: 'https://images.unsplash.com/photo-1601121141461-9d60c3b06385?q=80&w=600&auto=format&fit=crop' },
  { id: 25, name: 'Twisted Gold', category: 'Bracelets', price: '500', image: 'https://images.unsplash.com/photo-1602173574767-374e2d51d7f1?q=80&w=600&auto=format&fit=crop' },
  { id: 26, name: 'Minimalist Band', category: 'Bracelets', price: '300', image: 'https://images.unsplash.com/photo-1599643478518-a854e5da47f7?q=80&w=600&auto=format&fit=crop' },
  { id: 27, name: 'Pearl Chain', category: 'Bracelets', price: '550', image: 'https://images.unsplash.com/photo-1577717903328-94f837335272?q=80&w=600&auto=format&fit=crop' },
  { id: 28, name: 'Geometric Steel', category: 'Bracelets', price: '400', image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600&auto=format&fit=crop' },
  { id: 29, name: 'Leather Wrap', category: 'Bracelets', price: '250', image: 'https://images.unsplash.com/photo-1589674368545-efc4b57b777a?q=80&w=600&auto=format&fit=crop' },
  { id: 30, name: 'Charm Link', category: 'Bracelets', price: '380', image: 'https://images.unsplash.com/photo-1629226388484-9d5d59392e21?q=80&w=600&auto=format&fit=crop' },
  { id: 31, name: 'Classic Black', category: 'Belts', price: '250', image: 'https://images.unsplash.com/photo-1624823183546-512c98d4fb98?q=80&w=600&auto=format&fit=crop' },
  { id: 32, name: 'Tan Suede', category: 'Belts', price: '280', image: 'https://images.unsplash.com/photo-1617113938997-817887e22137?q=80&w=600&auto=format&fit=crop' },
  { id: 33, name: 'Logo Buckle', category: 'Belts', price: '400', image: 'https://images.unsplash.com/photo-1597403921234-e81a349c4885?q=80&w=600&auto=format&fit=crop' },
  { id: 34, name: 'Braided Brown', category: 'Belts', price: '220', image: 'https://images.unsplash.com/photo-1544265744-934336c1e54a?q=80&w=600&auto=format&fit=crop' },
  { id: 35, name: 'Wide Waist', category: 'Belts', price: '350', image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?q=80&w=600&auto=format&fit=crop' },
  { id: 36, name: 'Slim Navy', category: 'Belts', price: '200', image: 'https://images.unsplash.com/photo-1579240436940-023a1050a41d?q=80&w=600&auto=format&fit=crop' },
  { id: 37, name: 'Python Embossed', category: 'Belts', price: '450', image: 'https://images.unsplash.com/photo-1598218882229-c14326594df3?q=80&w=600&auto=format&fit=crop' },
  { id: 38, name: 'Double Ring', category: 'Belts', price: '275', image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=600&auto=format&fit=crop' },
  { id: 39, name: 'Modern Minimal', category: 'Belts', price: '230', image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=600&auto=format&fit=crop' },
  { id: 40, name: 'Heritage Gold', category: 'Belts', price: '500', image: 'https://images.unsplash.com/photo-1549488344-c77cb8776077?q=80&w=600&auto=format&fit=crop' },
];

const categories = ['All', 'Watches', 'Handbags', 'Bracelets', 'Belts'];

export default function ShopPage() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <section className="min-h-screen bg-[#FFFFFF] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="mb-12">
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-[#0A0A0A] mb-8">THE COLLECTION</h1>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-[#E5E5E5] pb-8">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#0A0A0A]/30" size={18} />
              <input
                type="text"
                placeholder="SEARCH COLLECTION..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent py-3 pl-10 pr-4 border border-[#E5E5E5] font-['Inter'] text-xs tracking-widest uppercase focus:border-[#D4AF37] outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 font-['Inter'] text-[10px] uppercase tracking-widest transition-all duration-300 ${
                    activeCategory === cat 
                      ? 'bg-[#0A0A0A] text-[#FFFFFF]' 
                      : 'bg-[#F9F9F9] text-[#0A0A0A] hover:bg-[#E5E5E5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <Link 
                to="/product-detail" 
                state={{ product }} 
                key={product.id}
                className="block group"
              >
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="cursor-pointer"
                >
                  <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-[#F9F9F9]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#0A0A0A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  
                  <h3 className="font-['Playfair_Display'] text-lg text-[#0A0A0A] mb-1">
                    {product.name}
                  </h3>
                  <p className="font-['Inter'] text-xs text-[#0A0A0A]/50 uppercase tracking-widest">
                    {product.category}
                  </p>
                  <p className="font-['Inter'] text-sm text-[#D4AF37] mt-2">
                    ${product.price}
                  </p>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <p className="font-['Inter'] text-[#0A0A0A]/40 uppercase tracking-widest">No pieces found matching your search.</p>
          </div>
        )}
      </div>
    </section>
  );
}