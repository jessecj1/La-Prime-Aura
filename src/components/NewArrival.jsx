import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1624823183546-512c98d4fb98?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1549488344-c77cb8776077?q=80&w=600&auto=format&fit=crop'
];

export default function NewArrivalsPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0A0A0A]/60 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#FFFFFF] w-full max-w-lg shadow-2xl relative overflow-hidden"
          >
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 z-10 text-[#0A0A0A] hover:text-[#D4AF37] transition-colors"
            >
              <X size={20} />
            </button>

            {/* Image Slider */}
            <div className="relative h-[300px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={images[currentIndex]}
                  // Slide animation logic
                  initial={{ x: '100%' }}     // Start off-screen right
                  animate={{ x: 0 }}          // Slide to center
                  exit={{ x: '-100%' }}       // Exit off-screen left
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              <span className="font-['Inter'] text-[10px] tracking-[0.3em] uppercase text-[#D4AF37] mb-2 block">
                Summer 2026
              </span>
              <h3 className="font-['Playfair_Display'] text-2xl text-[#0A0A0A] mb-4">
                The New Heritage Collection
              </h3>
              <p className="font-['Inter'] text-sm text-[#0A0A0A]/70 mb-6 leading-relaxed">
                Discover the latest arrivals in our signature series. Crafted with precision, designed for the modern connoisseur.
              </p>
              <button 
                onClick={() => setIsVisible(false)}
                className="w-full py-3 border border-[#0A0A0A] font-['Inter'] text-xs uppercase tracking-widest hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Collection <ArrowRight size={14} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}