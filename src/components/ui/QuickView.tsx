import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MessageCircle } from 'lucide-react';
import { GarmentItem, useStore } from '../../store';
import { GarmentArt } from '../illustrations/GarmentArt';
import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface QuickViewProps {
  item: GarmentItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickView = ({ item, isOpen, onClose }: QuickViewProps) => {
  const { savedItems, toggleSaveItem } = useStore();
  
  if (!item) return null;
  
  const isSaved = savedItems.includes(item.id);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/60 backdrop-blur-sm z-50"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-cream w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl pointer-events-auto flex flex-col md:flex-row relative"
            >
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/50 hover:bg-white backdrop-blur rounded-full flex items-center justify-center text-forest transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image side */}
              <div className="md:w-1/2 p-6 md:p-8 bg-sand/30">
                <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden relative">
                  <GarmentArt item={item} />
                  <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full font-mono text-[10px] uppercase font-bold text-forest backdrop-blur">
                    {item.condition}
                  </div>
                </div>
              </div>

              {/* Details side */}
              <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
                <div className="mb-6">
                  <h2 className="font-serif text-3xl text-forest mb-2">{item.title}</h2>
                  <div className="flex items-center gap-3 font-sans text-xl font-medium text-forest mb-4">
                    {item.price === 0 ? (
                      <span className="text-leaf">Free</span>
                    ) : (
                      <>
                        <span>₹{item.price}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-forest/40 line-through">₹{item.originalPrice}</span>
                        )}
                      </>
                    )}
                  </div>
                  <p className="font-sans text-forest/70 line-clamp-3">{item.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-3 rounded-xl border border-sand">
                    <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Brand</span>
                    <span className="font-sans font-medium text-forest">{item.brand}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-sand">
                    <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Size</span>
                    <span className="font-sans font-medium text-forest">{item.size}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-sand">
                    <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Material</span>
                    <span className="font-sans font-medium text-forest">{item.material}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-sand">
                    <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Color</span>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border border-forest/20" style={{ backgroundColor: item.colorHex }}></div>
                      <span className="font-sans font-medium text-forest text-sm">{item.colorName}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-auto space-y-3">
                  <Link 
                    to={`/marketplace/${item.id}`}
                    className="w-full bg-forest text-cream py-4 rounded-xl font-sans font-medium hover:bg-leaf transition-colors flex justify-center"
                    onClick={onClose}
                  >
                    View full details
                  </Link>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => toggleSaveItem(item.id)}
                      className={cn(
                        "flex-1 py-3 rounded-xl font-sans font-medium border-2 transition-colors flex items-center justify-center gap-2",
                        isSaved ? "border-terracotta text-terracotta bg-terracotta/5" : "border-forest/20 text-forest hover:border-forest"
                      )}
                    >
                      <Heart className={cn("w-5 h-5", isSaved && "fill-terracotta")} />
                      {isSaved ? "Saved" : "Save"}
                    </button>
                    <button className="flex-1 py-3 rounded-xl font-sans font-medium border-2 border-forest/20 text-forest hover:border-forest transition-colors flex items-center justify-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Ask Seller
                    </button>
                  </div>
                </div>
                
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
