import { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, Heart, Eye, SlidersHorizontal, Leaf } from 'lucide-react';
import { useStore, GarmentItem } from '../store';
import { GarmentArt } from '../components/illustrations/GarmentArt';
import { QuickView } from '../components/ui/QuickView';
import { cn } from '../lib/utils';

const ITEMS_PER_PAGE = 12;

const Marketplace = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { items, savedItems, toggleSaveItem } = useStore();
  
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [quickViewItem, setQuickViewItem] = useState<GarmentItem | null>(null);

  // Active filters from URL
  const searchQuery = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || 'All';
  const sortOption = searchParams.get('sort') || 'newest';
  const onlyFree = searchParams.get('free') === 'true';

  useEffect(() => {
    // Simulate network load
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [searchParams]);

  // Derived state
  const listedItems = useMemo(() => items.filter(i => i.status === 'Listed'), [items]);

  const filteredAndSortedItems = useMemo(() => {
    let result = [...listedItems];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(i => 
        i.title.toLowerCase().includes(q) || 
        i.brand.toLowerCase().includes(q) ||
        i.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (categoryFilter !== 'All') {
      result = result.filter(i => i.category === categoryFilter);
    }

    if (onlyFree) {
      result = result.filter(i => i.price === 0);
    }

    // Sort
    switch (sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'impact':
        result.sort((a, b) => b.co2SavedKg - a.co2SavedKg);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
        break;
    }

    return result;
  }, [listedItems, searchQuery, categoryFilter, sortOption, onlyFree]);

  const displayedItems = filteredAndSortedItems.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = displayedItems.length < filteredAndSortedItems.length;

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === null || value === '' || value === 'All') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
    setPage(1);
  };

  const categories = ['All', 'Women', 'Men', 'Kids', 'Shoes', 'Accessories'];
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'impact', label: 'Highest Impact' }
  ];

  return (
    <div className="bg-sand min-h-screen pt-24 pb-20">
      <Helmet>
        <title>Marketplace - Clova</title>
      </Helmet>

      {/* Hero Strip */}
      <div className="bg-cream border-b border-forest/10 pt-12 pb-8 mb-8">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="font-serif text-5xl text-forest mb-8">Find something loved.</h1>
          
          <div className="relative max-w-2xl mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-forest/50 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by brand, category, or style..."
              value={searchQuery}
              onChange={(e) => updateFilter('q', e.target.value)}
              className="w-full bg-white border border-forest/20 rounded-full py-4 pl-12 pr-4 font-sans text-forest focus:outline-none focus:border-leaf focus:ring-1 focus:ring-leaf transition-all shadow-sm"
            />
          </div>

          {/* Quick Categories */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => updateFilter('category', cat)}
                className={cn(
                  "px-6 py-2.5 rounded-full font-sans text-sm font-medium transition-all whitespace-nowrap border shadow-sm",
                  categoryFilter === cat 
                    ? "bg-forest text-cream border-forest" 
                    : "bg-white text-forest border-forest/10 hover:border-forest/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-8">
        {/* Desktop Top Filter Bar */}
        <div className="hidden md:flex items-center justify-between bg-cream p-3 pl-6 pr-4 rounded-full border border-forest/10 shadow-sm w-full">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-forest/70" />
              <span className="font-serif text-lg text-forest">Filters</span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="font-sans text-sm text-forest/70">Sort By:</span>
              <select 
                value={sortOption}
                onChange={(e) => updateFilter('sort', e.target.value)}
                className="bg-white border border-forest/10 rounded-full px-4 py-1.5 font-sans text-sm text-forest focus:outline-none focus:border-leaf cursor-pointer hover:border-forest/30 transition-colors"
              >
                {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>

            <div className="h-6 w-px bg-forest/10"></div>

            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={cn(
                "w-5 h-5 rounded flex items-center justify-center border transition-colors",
                onlyFree ? "bg-leaf border-leaf" : "bg-white border-forest/30 group-hover:border-forest"
              )}>
                {onlyFree && <X className="w-3 h-3 text-cream rotate-45" />}
              </div>
              <span className="font-sans text-sm text-forest whitespace-nowrap">Free items only</span>
              <input 
                type="checkbox" 
                className="hidden" 
                checked={onlyFree}
                onChange={(e) => updateFilter('free', e.target.checked ? 'true' : null)}
              />
            </label>
          </div>

          <div className="flex items-center gap-4">
            {(searchParams.toString() !== '') && (
              <button onClick={() => setSearchParams({})} className="text-xs font-mono uppercase text-forest/50 hover:text-terracotta transition-colors">
                Clear All
              </button>
            )}
            <span className="font-sans text-sm font-medium text-forest bg-forest/5 px-4 py-1.5 rounded-full border border-forest/10">
              {filteredAndSortedItems.length} Results
            </span>
          </div>
        </div>

        {/* Mobile Filter Button */}
        <div className="md:hidden flex justify-between items-center mb-4">
          <span className="font-sans text-forest font-medium">{filteredAndSortedItems.length} Results</span>
          <button 
            onClick={() => setIsMobileFiltersOpen(true)}
            className="flex items-center gap-2 bg-cream border border-forest/20 px-4 py-2 rounded-full font-sans text-sm font-medium"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
        </div>

        {/* Results Grid */}
        <div className="w-full">

          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-cream rounded-3xl p-4 animate-pulse h-80">
                  <div className="bg-forest/5 w-full h-48 rounded-2xl mb-4"></div>
                  <div className="bg-forest/5 h-4 w-3/4 rounded mb-2"></div>
                  <div className="bg-forest/5 h-4 w-1/2 rounded"></div>
                </div>
              ))}
            </div>
          ) : displayedItems.length > 0 ? (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                <AnimatePresence>
                  {displayedItems.map((item, i) => {
                    const isSaved = savedItems.includes(item.id);
                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                        key={item.id}
                        className="bg-cream rounded-3xl p-3 md:p-4 shadow-paper group relative hover:-translate-y-1 transition-all duration-300 stitched-border flex flex-col"
                      >
                        <div className="h-48 md:h-56 rounded-2xl mb-4 relative overflow-hidden bg-sand/30">
                          <GarmentArt item={item} />
                          
                          <button 
                            onClick={(e) => { e.preventDefault(); toggleSaveItem(item.id); }}
                            className="absolute top-2 right-2 w-8 h-8 md:w-10 md:h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-forest hover:text-terracotta transition-colors z-10"
                          >
                            <Heart className={cn("w-4 h-4 md:w-5 md:h-5", isSaved && "fill-terracotta text-terracotta")} />
                          </button>
                          
                          <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full font-mono text-[9px] md:text-[10px] uppercase tracking-wider text-forest font-bold">
                            {item.condition}
                          </div>

                          <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                            <button 
                              onClick={() => setQuickViewItem(item)}
                              className="bg-cream text-forest font-sans font-medium px-4 py-2 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all pointer-events-auto shadow-lg"
                            >
                              <Eye className="w-4 h-4" /> Quick View
                            </button>
                          </div>
                        </div>
                        
                        <div className="px-1 flex-1 flex flex-col">
                          <div className="flex justify-between items-start mb-1 gap-2">
                            <Link to={`/marketplace/${item.id}`} className="font-serif text-lg md:text-xl text-forest line-clamp-1 hover:text-leaf transition-colors flex-1">
                              {item.title}
                            </Link>
                          </div>
                          
                          <div className="font-sans font-medium text-forest mb-2">
                            {item.price === 0 ? <span className="text-leaf">Free</span> : `₹${item.price}`}
                          </div>
                          
                          <div className="mt-auto flex justify-between items-center text-xs">
                            <span className="font-sans text-forest/60 truncate">{item.size} • {item.brand}</span>
                            <div className="flex items-center gap-1 text-leaf bg-leaf/10 px-1.5 py-0.5 rounded-sm">
                              <Leaf className="w-3 h-3" />
                              <span className="font-mono text-[9px] font-bold">{item.co2SavedKg}kg</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {hasMore && (
                <div className="mt-12 text-center">
                  <button 
                    onClick={() => setPage(p => p + 1)}
                    className="bg-cream border border-forest/20 text-forest font-sans font-medium px-8 py-3 rounded-full hover:bg-forest hover:text-cream transition-colors"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-32 bg-cream rounded-3xl border border-dashed border-forest/20">
              <div className="w-24 h-24 bg-sand rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-forest/40" />
              </div>
              <h3 className="font-serif text-3xl text-forest mb-4">Nothing found</h3>
              <p className="font-sans text-forest/70 mb-8 max-w-sm mx-auto">
                We couldn't find any items matching your current filters. Try adjusting them or clear to see everything.
              </p>
              <button 
                onClick={() => setSearchParams({})}
                className="bg-forest text-cream font-sans font-medium px-8 py-3 rounded-full hover:bg-leaf transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>

      <QuickView item={quickViewItem} isOpen={!!quickViewItem} onClose={() => setQuickViewItem(null)} />
    </div>
  );
};

export default Marketplace;
