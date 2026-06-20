import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section className="py-24 bg-[#FFFFFF] w-full">
      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center">
        
        {/* Section Header */}
        <div className="mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#0A0A0A] mb-6"
          >
            THE <span className="text-[#D4AF37]">CONCIERGE</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-['Inter'] text-sm uppercase tracking-[0.2em] text-[#0A0A0A]/60"
          >
            Our team is at your disposal for any inquiries.
          </motion.p>
        </div>

        {/* Contact Details Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Direct Email */}
          <div className="space-y-4">
            <h3 className="font-['Playfair_Display'] text-lg text-[#0A0A0A]">Direct Correspondence</h3>
            <a 
              href="mailto:concierge@laprimeaura.com" 
              className="block font-['Inter'] text-sm text-[#D4AF37] hover:underline underline-offset-4 decoration-[#D4AF37]"
            >
              concierge@laprimeaura.com
            </a>
          </div>

          {/* Headquarters */}
          <div className="space-y-4">
            <h3 className="font-['Playfair_Display'] text-lg text-[#0A0A0A]">Maison Headquarters</h3>
            <p className="font-['Inter'] text-sm text-[#0A0A0A]/70 leading-relaxed">
              128 Avenue de Luxe, Suite 400<br />
              Paris, 75008, France
            </p>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-['Playfair_Display'] text-lg text-[#0A0A0A]">Operating Hours</h3>
            <p className="font-['Inter'] text-sm text-[#0A0A0A]/70 italic">
              Mon - Fri | 10:00 – 19:00 CET
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}