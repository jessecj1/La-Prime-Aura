import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Shop', href: 'shop' },
    { name: 'Our Story', href: '#story' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-[#FFFFFF] border-b border-[#0A0A0A]/5 ${
          isScrolled ? 'py-4 shadow-sm' : 'py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-[#0A0A0A] hover:text-[#D4AF37] transition-colors focus:outline-none"
            onClick={() => setIsOpen(true)}
            aria-label="Open Menu"
          >
            <Menu size={24} />
          </button>

          {/* Left: Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8 font-['Inter'] text-xs uppercase tracking-[0.2em]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#0A0A0A] hover:text-[#D4AF37] transition-colors duration-300 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#D4AF37] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Center: Brand Identity */}
          <div className="text-center absolute left-1/2 transform -translate-x-1/2">
            <a href="#" className="block select-none">
              <h1 className="font-['Playfair_Display'] text-xl md:text-2xl font-bold tracking-[0.25em] text-[#0A0A0A]">
                LA PRIME <span className="text-[#D4AF37]">AURA</span>
              </h1>
              <p className="font-['Inter'] text-[7px] md:text-[8px] tracking-[0.5em] text-[#0A0A0A]/60 uppercase mt-0.5">
                Luxury Accessories
              </p>
            </a>
          </div>

          {/* Right: Utility Icons */}
          <div className="flex items-center space-x-4 md:space-x-6 text-[#0A0A0A]">
            <button className="hover:text-[#D4AF37] transition-colors p-1" aria-label="Search">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <a 
              href="shop" 
              className="hover:text-[#D4AF37] transition-colors p-1 relative group"
              aria-label="View Collection"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#FFFFFF] text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center scale-70 group-hover:scale-110 transition-transform">
                !
              </span>
            </a>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-[#FFFFFF]/70 backdrop-blur-sm z-50 md:hidden"
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: 'easeInOut' }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-[360px] bg-[#1A1A1A] border-r border-[#D4AF37]/20 z-50 p-8 flex flex-col justify-between md:hidden shadow-2xl"
            >
              <div>
                {/* Close Button & Brand Header */}
                <div className="flex items-center justify-between pb-8 border-b border-[#E8D7A5]/10">
                  <div className="text-left">
                    <h2 className="font-['Playfair_Display'] text-lg font-bold tracking-wider text-[#FFFFFF]">
                      LA PRIME <span className="text-[#D4AF37]">AURA</span>
                    </h2>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="text-[#E8D7A5] hover:text-[#D4AF37] transition-colors"
                    aria-label="Close Menu"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Mobile Nav Links */}
                <div className="flex flex-col space-y-6 mt-12 font-['Inter'] text-sm uppercase tracking-[0.2em]">
                  {navLinks.map((link, index) => (
                    <motion.a
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="text-[#E8D7A5] hover:text-[#D4AF37] transition-colors py-2 block border-b border-[#E8D7A5]/5"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* Footer details inside the drawer */}
              <div className="text-center font-['Inter'] text-[10px] tracking-widest text-[#E8D7A5]/40 uppercase">
                © 2026 LA PRIME AURA
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}