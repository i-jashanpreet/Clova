import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { Jacket, Dress, Jeans, Tshirt, Scarf } from '../components/illustrations/Garments';

type GarmentType = 'Jacket' | 'Jeans' | 'Dress' | 'T-shirt' | 'Scarf';
type Condition = 'Like new' | 'Good' | 'Worn' | 'Damaged';

const garmentIcons: Record<GarmentType, any> = {
  'Jacket': Jacket,
  'Jeans': Jeans,
  'Dress': Dress,
  'T-shirt': Tshirt,
  'Scarf': Scarf
};

const InteractiveDemo = () => {
  const [selectedType, setSelectedType] = useState<GarmentType>('Jacket');
  const [selectedCondition, setSelectedCondition] = useState<Condition>('Like new');
  const [showResults, setShowResults] = useState(false);

  const handleCalculate = () => {
    setShowResults(false);
    setTimeout(() => setShowResults(true), 100);
  };

  // Simple client-side rules for demonstration
  const getResults = () => {
    let results = [
      { id: 'resell', label: 'Resell', color: 'bg-pathways-resell', score: 20, reason: 'Good base option' },
      { id: 'donate', label: 'Donate', color: 'bg-pathways-donate', score: 20, reason: 'Charities accept this' },
      { id: 'reuse', label: 'Reuse', color: 'bg-pathways-reuse', score: 20, reason: 'Great for swapping' },
      { id: 'upcycle', label: 'Upcycle', color: 'bg-pathways-upcycle', score: 20, reason: 'Fabric can be reused' },
      { id: 'recycle', label: 'Recycle', color: 'bg-pathways-recycle', score: 20, reason: 'Last resort for textiles' },
    ];

    if (selectedCondition === 'Like new') {
      results.find(r => r.id === 'resell')!.score = 95;
      results.find(r => r.id === 'resell')!.reason = 'Highest value return!';
      results.find(r => r.id === 'donate')!.score = 70;
    } else if (selectedCondition === 'Good') {
      results.find(r => r.id === 'donate')!.score = 90;
      results.find(r => r.id === 'donate')!.reason = 'Perfect for charity shops';
      results.find(r => r.id === 'reuse')!.score = 85;
    } else if (selectedCondition === 'Worn') {
      results.find(r => r.id === 'reuse')!.score = 90;
      results.find(r => r.id === 'reuse')!.reason = 'Give it to someone who doesn\'t mind wear';
      results.find(r => r.id === 'upcycle')!.score = 70;
    } else if (selectedCondition === 'Damaged') {
      results.find(r => r.id === 'recycle')!.score = 98;
      results.find(r => r.id === 'recycle')!.reason = 'Needs to be broken down into fibers';
      results.find(r => r.id === 'upcycle')!.score = 80;
      results.find(r => r.id === 'upcycle')!.reason = 'Good parts can be salvaged';
      results.find(r => r.id === 'resell')!.score = 0;
      results.find(r => r.id === 'donate')!.score = 0;
    }

    return results.sort((a, b) => b.score - a.score);
  };

  const SelectedGarment = garmentIcons[selectedType];

  return (
    <section className="py-32 bg-sand relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-forest mb-4">See it in action.</h2>
          <p className="font-sans text-xl text-forest/70">Tell us what you have, we'll tell you where it should go.</p>
        </div>

        <div className="bg-cream rounded-4xl p-8 md:p-12 shadow-paper stitched-border flex flex-col md:flex-row gap-12">
          
          {/* Controls */}
          <div className="flex-1 space-y-10">
            <div>
              <p className="font-mono text-sm uppercase text-forest/70 mb-4">1. What is it?</p>
              <div className="flex flex-wrap gap-3">
                {(Object.keys(garmentIcons) as GarmentType[]).map(type => (
                  <button
                    key={type}
                    onClick={() => { setSelectedType(type); setShowResults(false); }}
                    className={cn(
                      "px-5 py-2.5 rounded-full font-sans font-medium transition-all duration-300 border",
                      selectedType === type 
                        ? "bg-forest text-cream border-forest shadow-[4px_4px_0px_#2F8F5B] -translate-y-1" 
                        : "bg-transparent text-forest border-forest/20 hover:border-forest/50"
                    )}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-sm uppercase text-forest/70 mb-4">2. What condition is it in?</p>
              <div className="flex flex-wrap gap-3">
                {(['Like new', 'Good', 'Worn', 'Damaged'] as Condition[]).map(cond => (
                  <button
                    key={cond}
                    onClick={() => { setSelectedCondition(cond); setShowResults(false); }}
                    className={cn(
                      "px-5 py-2.5 rounded-full font-sans font-medium transition-all duration-300 border",
                      selectedCondition === cond 
                        ? "bg-leaf text-cream border-leaf shadow-[4px_4px_0px_#16382B] -translate-y-1" 
                        : "bg-transparent text-forest border-forest/20 hover:border-forest/50"
                    )}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={handleCalculate}
              className="w-full bg-terracotta text-cream font-sans text-lg font-medium py-4 rounded-xl hover:bg-terracotta/90 transition-colors relative overflow-hidden group"
            >
              <span className="relative z-10">Show me options</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-cream/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]"></div>
            </button>
          </div>

          {/* Results Display */}
          <div className="flex-1 bg-white rounded-3xl p-6 border border-sand shadow-sm relative overflow-hidden">
            
            {!showResults ? (
              <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                <SelectedGarment fill="#EADFC8" className="w-32 h-32 mb-6" />
                <p className="font-sans text-forest">Select options and tap<br/>"Show me options"</p>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col"
              >
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-sand">
                  <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center shrink-0">
                    <SelectedGarment fill="#16382B" />
                  </div>
                  <div>
                    <h4 className="font-serif text-2xl text-forest">{selectedType}</h4>
                    <p className="font-sans text-sm text-forest/60">Condition: {selectedCondition}</p>
                  </div>
                </div>

                <div className="flex-1 flex flex-col gap-5 justify-center">
                  <AnimatePresence>
                    {getResults().slice(0,3).map((res, i) => (
                      <motion.div 
                        key={res.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2 }}
                        className="w-full"
                      >
                        <div className="flex justify-between font-sans text-sm mb-1 text-forest font-medium">
                          <span>{i + 1}. {res.label}</span>
                          <span>{res.score}% Match</span>
                        </div>
                        <div className="h-3 w-full bg-sand rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${res.score}%` }}
                            transition={{ delay: 0.2 + (i * 0.2), duration: 0.8, ease: "easeOut" }}
                            className={cn("h-full rounded-full", res.color)}
                          />
                        </div>
                        <p className="font-sans text-xs text-forest/60 mt-1">{res.reason}</p>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
            
          </div>
        </div>
      </div>
      
      {/* Decorative Blobs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-lime/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-pathways-reuse/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>
    </section>
  );
};

export default InteractiveDemo;
