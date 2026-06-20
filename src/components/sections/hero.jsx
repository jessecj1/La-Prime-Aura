import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const backgroundImages = [
  "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=2080&auto=format&fit=crop", // Watch 1
  "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=2070&auto=format&fit=crop", // Luxury Bag
  "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=2070&auto=format&fit=crop", // Watch 2
  "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop", // Gold Jewelry
  "https://images.unsplash.com/photo-1624823183546-512c98d4fb98?q=80&w=2070&auto=format&fit=crop", // Premium Leather
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1999&auto=format&fit=crop", // Minimalist Watch
  "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=2000&auto=format&fit=crop", // Perfume
  "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2000&auto=format&fit=crop", // Sunglasses
  "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=2000&auto=format&fit=crop", // Luxury Wallet
  "https://images.unsplash.com/photo-1605100804763-247f6734d8b6?q=80&w=2000&auto=format&fit=crop"  // Rings/Cufflinks
];

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Cycle through 10 images every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-[#FFFFFF] overflow-hidden">
      
      {/* Background Image Slider (Subtle Grayscale for White Mode) */}
      <div className="absolute inset-0 opacity-70 mix-blend-luminosity">
        {backgroundImages.map((src, index) => (
          <motion.div
            key={src}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentImageIndex ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url("${src}")` }}
          />
        ))}
      </div>
      
      {/* Light Gradient Overlay to Ensure Crisp Text Legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/40 via-[#FFFFFF]/70 to-[#FFFFFF]" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16">
        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl font-bold text-[#0A0A0A] tracking-widest mb-6"
        >
          LUXURY <span className="text-[#8b7355] block sm:inline">REDEFINED</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="font-['Inter'] text-sm md:text-base text-[#1A1A1A]/70 tracking-[0.2em] uppercase max-w-2xl mb-10"
        >
          Discover timeless accessories crafted for excellence.
        </motion.p>

        {/* High-Contrast Luxury Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <a 
            href="#shop"
            className="px-10 py-4 bg-[#0A0A0A] text-[#FFFFFF] font-['Inter'] text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-colors duration-300 text-center shadow-lg shadow-[#0A0A0A]/10"
          >
            Explore Collection
          </a>
          
          <a 
            href="https://wa.me/YOUR_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-transparent border border-[#0A0A0A] text-[#0A0A0A] font-['Inter'] text-xs uppercase tracking-[0.15em] font-bold hover:bg-[#0A0A0A]/5 transition-colors duration-300 text-center"
          >
            Order via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}