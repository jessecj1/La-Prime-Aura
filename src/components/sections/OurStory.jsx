import { motion } from 'framer-motion';

export default function OurStory() {
  return (
    <section className="py-24 bg-[#FFFFFF] w-full">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <h3 className="font-['Inter'] text-xs font-bold tracking-[0.3em] uppercase text-[#D4AF37] mb-6">
              The Heritage
            </h3>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl text-[#0A0A0A] mb-8 leading-tight">
              Crafted for <br/> <span className="italic">Timeless Elegance</span>
            </h2>
            <p className="font-['Inter'] text-base md:text-lg text-[#0A0A0A]/70 mb-8 leading-relaxed">
              At La Prime Aura, we believe that luxury is not just an aesthetic—it is a discipline. 
              Founded on the principles of precision and minimal design, every piece we curate 
              is a testament to the artisans who shaped it. We don't just create accessories; 
              we craft the details that define your legacy.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="border border-[#0A0A0A] px-8 py-4 font-['Inter'] text-xs uppercase tracking-[0.2em] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-all duration-300"
            >
              Our Philosophy
            </motion.button>
          </motion.div>

          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="order-1 lg:order-2 relative h-[500px] md:h-[600px] w-full"
          >
            <div className="absolute inset-0 bg-[#E5E5E5] transform translate-x-4 translate-y-4" /> {/* Decorative background box */}
            <img 
              src="https://images.unsplash.com/photo-1608455361817-53c929baa5dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjE1fHxtYWtpbmd8ZW58MHx8MHx8fDA%3D" 
              alt="Artisan craftsmanship" 
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}