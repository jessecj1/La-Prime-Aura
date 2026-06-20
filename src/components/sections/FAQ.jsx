import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqData = [
  {
    question: "What is the La Prime Aura warranty policy?",
    answer: "Every piece in our collection is backed by a lifetime craftsmanship warranty. We stand by the integrity of our materials and the precision of our artisans. If your accessory requires maintenance, our dedicated care team is at your service."
  },
  {
    question: "How do I care for my leather goods?",
    answer: "To preserve the luster of your leather, we recommend storing your pieces in the provided dust bag when not in use. Avoid prolonged exposure to direct sunlight and moisture. For deep cleaning, please consult a professional leather specialist."
  },
  {
    question: "Do you offer international shipping?",
    answer: "Yes, we ship globally via our curated logistics partners. All international orders are fully insured and require a signature upon delivery. Shipping timelines and duties are calculated at checkout."
  },
  {
    question: "Can I customize or engrave my items?",
    answer: "Select items in our signature collection offer bespoke engraving services. Please look for the 'Personalization' toggle on eligible product pages to customize your piece with your initials or a significant date."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#FFFFFF] w-full">
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl text-[#0A0A0A] mb-6">
            CLIENT <span className="text-[#D4AF37]">SERVICES</span>
          </h2>
          <p className="font-['Inter'] text-sm uppercase tracking-[0.2em] text-[#0A0A0A]/60">
            Frequently Asked Questions
          </p>
        </div>

        {/* Accordion List */}
        <div className="border-t border-[#E5E5E5]">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-[#E5E5E5]">
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full py-8 flex justify-between items-center text-left focus:outline-none group"
              >
                <span className={`font-['Playfair_Display'] text-lg md:text-xl transition-colors duration-300 ${activeIndex === index ? 'text-[#D4AF37]' : 'text-[#0A0A0A] group-hover:text-[#D4AF37]'}`}>
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-[#0A0A0A]"
                >
                  <Plus size={20} />
                </motion.div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 font-['Inter'] text-sm md:text-base text-[#0A0A0A]/70 leading-relaxed pr-8">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}