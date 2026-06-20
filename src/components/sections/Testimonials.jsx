import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Eleanor Vance',
    role: 'Collector',
    quote: 'The craftsmanship behind every piece is simply unparalleled. La Prime Aura has become my go-to for statement accessories.',
  },
  {
    name: 'Julian Sterling',
    role: 'Interior Designer',
    quote: 'A seamless blend of timeless elegance and modern durability. I have never been more impressed with an unboxing experience.',
  },
  {
    name: 'Sophia Aris',
    role: 'Fashion Editor',
    quote: 'Finally, an accessory house that understands the beauty of subtle luxury. Their pieces elevate any outfit effortlessly.',
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#FFFFFF] w-full border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#0A0A0A] mb-4"
          >
            CLIENT <span className="text-[#D4AF37]">REFLECTIONS</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "40px" }}
            viewport={{ once: true }}
            className="h-[1px] bg-[#D4AF37] mx-auto"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center text-center group"
            >
              {/* Star Rating */}
              <div className="flex gap-1 mb-6 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              {/* Quote */}
              <p className="font-['Playfair_Display'] text-lg md:text-xl text-[#0A0A0A]/80 italic mb-8 leading-relaxed">
                "{t.quote}"
              </p>

              {/* Attribution */}
              <div className="mt-auto">
                <h4 className="font-['Inter'] text-sm font-bold uppercase tracking-widest text-[#0A0A0A]">
                  {t.name}
                </h4>
                <p className="font-['Inter'] text-[10px] uppercase tracking-[0.2em] text-[#0A0A0A]/40 mt-1">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}