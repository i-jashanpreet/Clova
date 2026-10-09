import React, { useState } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { testimonials } from '../data/mockData';
import { cn } from '../lib/utils';
import { Quote } from 'lucide-react';

const Voices = () => {
  const [cards, setCards] = useState(testimonials);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo, id: number) => {
    // If swiped far enough
    if (Math.abs(info.offset.x) > 100 || Math.abs(info.offset.y) > 100) {
      setCards(prev => {
        const topCardIndex = prev.findIndex(c => c.id === id);
        if (topCardIndex === -1) return prev;
        
        const newCards = [...prev];
        const topCard = newCards.splice(topCardIndex, 1)[0];
        // Move to back
        newCards.unshift(topCard);
        return newCards;
      });
    }
  };

  return (
    <section className="py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <div>
          <div className="font-mono text-sm uppercase tracking-widest text-leaf mb-4 flex items-center gap-4">
            <span>Voices</span>
            <div className="h-px w-12 bg-leaf/30"></div>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-forest mb-6">Hear from our community.</h2>
          <p className="font-sans text-xl text-forest/70 max-w-md">Real stories from people who found a better next life for their clothes.</p>
          <div className="mt-8 font-mono text-xs uppercase text-forest/50 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse"></span>
            Drag to explore
          </div>
        </div>

        <div className="relative h-[400px] flex items-center justify-center">
          <AnimatePresence>
            {cards.map((card, index) => {
              const isTop = index === cards.length - 1;
              // Calculate style based on position in stack (z-index)
              const offset = (cards.length - 1 - index) * 10;
              
              return (
                <motion.div
                  key={card.id}
                  className={cn(
                    "absolute w-[300px] md:w-[380px] p-8 md:p-10 rounded-3xl shadow-paper cursor-grab active:cursor-grabbing",
                    card.color
                  )}
                  style={{
                    originX: 0.5,
                    originY: 0.5,
                  }}
                  initial={{ scale: 0.8, opacity: 0, y: offset }}
                  animate={{ 
                    scale: 1 - (cards.length - 1 - index) * 0.05,
                    y: offset,
                    rotate: isTop ? card.rotate : (index % 2 === 0 ? 2 : -2),
                    zIndex: index
                  }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  drag={isTop ? true : false}
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  onDragEnd={(e, info) => handleDragEnd(e, info, card.id)}
                  whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                >
                  <Quote className="w-10 h-10 mb-6 opacity-30" />
                  <p className="font-sans text-xl md:text-2xl font-medium mb-10 leading-snug">"{card.text}"</p>
                  <div>
                    <p className="font-serif text-xl font-bold">{card.author}</p>
                    <p className="font-sans text-sm opacity-80">{card.role}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
};

export default Voices;
