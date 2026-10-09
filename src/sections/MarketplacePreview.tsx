import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { GarmentArt } from '../components/illustrations/GarmentArt';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const MarketplacePreview = () => {
  const [filter, setFilter] = useState('All');
  const carouselRef = useRef<HTMLDivElement>(null);

  const { items, savedItems, toggleSaveItem } = useStore();
  const listedItems = items.filter(i => i.status === 'Listed');

  const categories = ['All', 'Women', 'Men', 'Kids', 'Shoes'];
  
  const filteredItems = filter === 'All' 
    ? listedItems.slice(0, 10) 
    : listedItems.filter(item => item.category === filter).slice(0, 10);

  return (
    <section className="py-32 bg-sand relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <div className="font-mono text-sm uppercase tracking-widest text-leaf mb-4 flex items-center gap-4">
              <span>The Marketplace</span>
              <div className="h-px w-12 bg-leaf/30"></div>
            </div>
            <h2 className="font-serif text-5xl md:text-6xl text-forest">Find something loved.</h2>
          </div>
          
          <Link to="/marketplace" className="hidden md:flex items-center gap-2 text-forest font-medium hover:text-leaf transition-colors group">
            Browse marketplace
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full font-sans text-sm font-medium transition-all duration-300 whitespace-nowrap",
                filter === cat 
                  ? "bg-forest text-cream" 
                  : "bg-cream text-forest border border-forest/20 hover:border-forest"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Draggable Carousel */}
      <div className="w-full">
        <motion.div 
          ref={carouselRef}
          className="flex gap-6 pb-12 overflow-x-auto snap-x hide-scrollbar px-6 md:px-[max(1.5rem,calc((100vw-80rem)/2))]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isSaved = savedItems.includes(item.id);
              return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="snap-start min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] bg-cream rounded-3xl p-4 shadow-paper group relative hover:-translate-y-2 transition-transform duration-300 stitched-border"
              >
                <div className="h-64 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden bg-sand/30">
                  <GarmentArt item={item} />
                  
                  {/* Heart Toggle */}
                  <button 
                    onClick={() => toggleSaveItem(item.id)}
                    className="absolute top-3 right-3 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-forest hover:text-terracotta transition-colors z-10"
                  >
                    <Heart className={cn("w-5 h-5", isSaved && "fill-terracotta text-terracotta")} />
                  </button>
                  
                  <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-forest font-bold">
                    {item.condition}
                  </div>
                </div>
                
                <Link to={`/marketplace/${item.id}`} className="px-2 block">
                  <div className="flex justify-between items-start mb-1 gap-2">
                    <h3 className="font-serif text-xl text-forest line-clamp-1">{item.title}</h3>
                    <span className="font-sans font-medium text-lg text-forest shrink-0">
                      {item.price === 0 ? <span className="text-leaf">Free</span> : `₹${item.price}`}
                    </span>
                  </div>
                  <p className="font-sans text-sm text-forest/60">Size {item.size} • {item.brand}</p>
                </Link>
              </motion.div>
            )})}
          </AnimatePresence>
        </motion.div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-4 md:hidden">
        <Link to="/marketplace" className="w-full py-4 rounded-xl border border-forest text-forest font-medium flex items-center justify-center gap-2">
          Browse marketplace
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

export default MarketplacePreview;
