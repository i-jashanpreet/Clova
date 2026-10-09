import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { faqs } from '../data/mockData';
import { cn } from '../lib/utils';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-32 bg-sand relative">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-forest mb-4">Questions?</h2>
          <p className="font-sans text-xl text-forest/70">We've got answers.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-cream rounded-2xl border border-forest/10 overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full text-left px-6 py-6 md:px-8 md:py-8 flex justify-between items-center gap-4 hover:bg-white/50 transition-colors"
                >
                  <h3 className="font-sans text-lg md:text-xl font-medium text-forest pr-8">{faq.question}</h3>
                  <div className={cn(
                    "w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center shrink-0 transition-transform duration-500",
                    isOpen ? "rotate-45 bg-leaf/20 text-leaf" : "text-forest"
                  )}>
                    <Plus className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 text-forest/70 font-sans text-lg leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
