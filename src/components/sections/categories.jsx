import { motion } from 'framer-motion';

const categories = [
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000&auto=format&fit=crop', span: 'md:col-span-2' },
  { name: 'Handbags', image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800&auto=format&fit=crop', span: 'col-span-1' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop', span: 'col-span-1' },
  { name: 'Belts', image: 'https://images.unsplash.com/photo-1624823183546-512c98d4fb98?q=80&w=800&auto=format&fit=crop', span: 'col-span-1' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop', span: 'col-span-1' }
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
  }
};

export default function FeaturedCategories() {
  return (
    <section className="py-24 bg-[#FFFFFF] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Playfair_Display'] text-4xl md:text-6xl font-bold text-[#0A0A0A] tracking-wide mb-6"
          >
            CURATED <span className="text-[#D4AF37]">COLLECTIONS</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            className="h-[1px] bg-[#D4AF37]"
          />
        </div>

        {/* Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]"
        >
          {categories.map((category) => (
            <motion.a
              key={category.name}
              variants={itemVariants}
              href={`#${category.name.toLowerCase()}`}
              className={`relative group overflow-hidden block ${category.span} rounded-sm`}
            >
              {/* Background Image with Zoom */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                style={{ backgroundImage: `url("${category.image}")` }}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/20 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-['Playfair_Display'] text-3xl text-[#FFFFFF] mb-3 tracking-widest uppercase">
                  {category.name}
                </h3>
                
                <div className="flex items-center gap-4 overflow-hidden">
                  <span className="font-['Inter'] text-xs text-[#E8D7A5] tracking-[0.2em] uppercase font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-150">
                    Explore
                  </span>
                  <div className="h-[1px] w-0 bg-[#E8D7A5] group-hover:w-16 transition-all duration-700 ease-out" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}