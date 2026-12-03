import { useState } from 'react';
import { motion, PanInfo } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, Quote, Sparkles } from 'lucide-react';
import { testimonials } from '../data/mockData';
import { cn } from '../lib/utils';

type Testimonial = (typeof testimonials)[number];

const Voices = () => {
  // Render top card at the end of the array so testimonials[0] starts on top
  const [cards, setCards] = useState<Testimonial[]>(() => [...testimonials].reverse());

  const topCard = cards[cards.length - 1];
  const activeNumber = testimonials.findIndex((t) => t.id === topCard.id) + 1;

  const nextCard = () => {
    setCards((prev) => {
      const next = [...prev];
      const currentTop = next.pop();
      if (currentTop) next.unshift(currentTop);
      return next;
    });
  };

  const prevCard = () => {
    setCards((prev) => {
      const next = [...prev];
      const bottom = next.shift();
      if (bottom) next.push(bottom);
      return next;
    });
  };

  const selectCard = (id: number) => {
    setCards((prev) => {
      const targetIndex = prev.findIndex((c) => c.id === id);
      if (targetIndex === -1 || targetIndex === prev.length - 1) return prev;
      // Rotate so targetIndex lands at the end (top of stack)
      const after = prev.slice(targetIndex + 1);
      const upToTarget = prev.slice(0, targetIndex + 1);
      return [...after, ...upToTarget];
    });
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipedFar = Math.abs(info.offset.x) > 70 || Math.abs(info.offset.y) > 70;
    const flickedFast = Math.abs(info.velocity.x) > 350 || Math.abs(info.velocity.y) > 350;
    if (swipedFar || flickedFast) {
      if (info.offset.x > 70 || info.velocity.x > 350) {
        prevCard();
      } else {
        nextCard();
      }
    }
  };

  return (
    <section className="py-24 md:py-32 bg-cream overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        {/* Left: Copy & Controls */}
        <div className="lg:col-span-5">
          <div className="font-mono text-sm uppercase tracking-widest text-leaf mb-4 flex items-center gap-4">
            <span>Voices</span>
            <div className="h-px w-12 bg-leaf/30"></div>
          </div>

          <h2 className="font-serif text-5xl md:text-6xl text-forest leading-[1.05] mb-6">
            Hear from our community.
          </h2>

          <p className="font-sans text-xl text-forest/75 max-w-md leading-relaxed">
            Real stories from people who found a better next life for their clothes.
          </p>

          {/* Interactive Deck Controls */}
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevCard}
                aria-label="Previous community story"
                className="w-12 h-12 rounded-full border border-forest/20 bg-white/70 text-forest flex items-center justify-center hover:bg-forest hover:text-cream hover:border-forest transition-colors shadow-sm"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextCard}
                aria-label="Next community story"
                className="w-12 h-12 rounded-full border border-forest/20 bg-white/70 text-forest flex items-center justify-center hover:bg-forest hover:text-cream hover:border-forest transition-colors shadow-sm"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Select a community story">
              {testimonials.map((t) => {
                const isActive = t.id === topCard.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Story by ${t.author}`}
                    onClick={() => selectCard(t.id)}
                    className={cn(
                      'h-2.5 rounded-full transition-all duration-300',
                      isActive ? 'w-8 bg-forest' : 'w-2.5 bg-forest/20 hover:bg-forest/40'
                    )}
                  />
                );
              })}
            </div>

            <span className="font-mono text-xs uppercase tracking-widest text-forest/55">
              {String(activeNumber).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>
          </div>

          <div className="mt-6 font-mono text-xs uppercase tracking-wider text-forest/50 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta animate-pulse"></span>
            Drag card or use arrows to explore
          </div>
        </div>

        {/* Right: Draggable Testimonial Deck */}
        <div className="lg:col-span-7 relative min-h-[430px] sm:min-h-[450px] flex items-center justify-center select-none">
          {/* Subtle decorative backdrop */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-sand/70 blur-2xl pointer-events-none" />

          {cards.map((card, index) => {
            const depth = cards.length - 1 - index;
            const isTop = depth === 0;
            const isDark = card.color.includes('text-cream');

            return (
              <motion.article
                key={card.id}
                className={cn(
                  'absolute w-[310px] sm:w-[400px] md:w-[430px] p-7 sm:p-9 rounded-3xl border shadow-[0_14px_40px_-8px_rgba(22,56,43,0.16)] flex flex-col justify-between',
                  isDark ? 'border-cream/15' : 'border-forest/15',
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
                  card.color
                )}
                style={{
                  originX: 0.5,
                  originY: 0.5,
                }}
                initial={false}
                animate={{
                  scale: 1 - depth * 0.045,
                  x: depth * 12,
                  y: depth * 10,
                  rotate: isTop ? card.rotate : depth % 2 === 0 ? -3 : 3,
                  opacity: depth > 3 ? 0 : 1 - depth * 0.06,
                  zIndex: index + 1,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                drag={isTop}
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.75}
                onDragEnd={isTop ? handleDragEnd : undefined}
                onClick={!isTop ? () => selectCard(card.id) : undefined}
                whileDrag={{ scale: 1.03, rotate: 0 }}
                whileHover={isTop ? { y: -4 } : undefined}
              >
                {/* Top metadata row */}
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border',
                      isDark
                        ? 'bg-cream/15 text-cream border-cream/20'
                        : 'bg-forest/10 text-forest border-forest/15'
                    )}
                  >
                    <Sparkles className="w-3 h-3" />
                    {card.pathway}
                  </span>

                  <span
                    className={cn(
                      'font-mono text-[11px] uppercase tracking-wider',
                      isDark ? 'text-cream/75' : 'text-forest/65'
                    )}
                  >
                    {card.impact}
                  </span>
                </div>

                {/* Quote */}
                <div className="mb-8">
                  <Quote
                    className={cn(
                      'w-8 h-8 mb-4',
                      isDark ? 'text-cream/35' : 'text-forest/25'
                    )}
                  />
                  <p className="font-sans text-lg sm:text-xl font-medium leading-relaxed">
                    "{card.text}"
                  </p>
                </div>

                {/* Author footer */}
                <div
                  className={cn(
                    'pt-5 border-t flex items-center justify-between gap-4',
                    isDark ? 'border-cream/15' : 'border-forest/10'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center font-serif text-lg font-bold shrink-0',
                        isDark ? 'bg-cream text-forest' : 'bg-forest text-cream'
                      )}
                    >
                      {card.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-serif text-lg font-bold leading-tight">{card.author}</p>
                      <p className={cn('font-sans text-sm', isDark ? 'text-cream/80' : 'text-forest/70')}>
                        {card.role}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      'inline-flex items-center gap-1 font-mono text-xs',
                      isDark ? 'text-cream/70' : 'text-forest/60'
                    )}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {card.location}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Voices;
