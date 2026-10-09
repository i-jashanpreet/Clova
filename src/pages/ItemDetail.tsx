import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Heart, MessageCircle, Share, Leaf, Droplets, ArrowRight } from 'lucide-react';
import { useStore } from '../store';
import { GarmentArt } from '../components/illustrations/GarmentArt';
import { cn } from '../lib/utils';

const ItemDetail = () => {
  const { id } = useParams();
  const { items, savedItems, toggleSaveItem, sendRequest, user, addToast } = useStore();
  const [isRequesting, setIsRequesting] = useState(false);
  const [requestMsg, setRequestMsg] = useState('Hi, I am interested in this item!');
  
  const item = items.find(i => i.id === id);
  const isSaved = item ? savedItems.includes(item.id) : false;

  const moreFromSeller = useMemo(() => {
    if (!item) return [];
    return items.filter(i => i.sellerId === item.sellerId && i.id !== item.id).slice(0, 4);
  }, [item, items]);

  const similarItems = useMemo(() => {
    if (!item) return [];
    return items.filter(i => i.category === item.category && i.id !== item.id).slice(0, 4);
  }, [item, items]);

  if (!item) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-cream px-6">
        <h2 className="font-serif text-4xl text-forest mb-4">Item not found</h2>
        <Link to="/marketplace" className="text-leaf hover:underline">Back to Marketplace</Link>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    addToast('Link copied to clipboard!');
  };

  const handleSendRequest = () => {
    if (!user) {
      addToast('Please login to request items', 'error');
      return;
    }
    sendRequest(item.id, requestMsg);
    setIsRequesting(false);
    addToast('Request sent successfully!');
  };

  return (
    <div className="bg-sand min-h-screen pt-24 pb-20">
      <Helmet>
        <title>{item.title} - Clova</title>
      </Helmet>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 mb-8 font-mono text-xs uppercase tracking-wider text-forest/50">
        <Link to="/marketplace" className="hover:text-forest">Marketplace</Link> 
        <span className="mx-2">/</span> 
        <Link to={`/marketplace?category=${item.category}`} className="hover:text-forest">{item.category}</Link> 
        <span className="mx-2">/</span> 
        <span className="text-forest">{item.subcategory}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        
        {/* Left: Gallery */}
        <div>
          <div className="bg-cream rounded-4xl aspect-[4/5] p-8 md:p-12 shadow-paper stitched-border relative overflow-hidden mb-4">
            <GarmentArt item={item} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[1,2,3].map(i => (
              <div key={i} className="bg-cream rounded-2xl aspect-square p-4 opacity-50 hover:opacity-100 cursor-pointer transition-opacity border border-forest/10">
                <GarmentArt item={item} fill={item.colorHex} />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start gap-4 mb-4">
            <h1 className="font-serif text-4xl md:text-5xl text-forest">{item.title}</h1>
            <button 
              onClick={handleShare}
              className="w-12 h-12 shrink-0 rounded-full bg-cream border border-forest/10 flex items-center justify-center text-forest hover:bg-white transition-colors"
            >
              <Share className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="font-sans text-3xl font-medium text-forest">
              {item.price === 0 ? <span className="text-leaf">Free</span> : `₹${item.price}`}
            </span>
            {item.originalPrice && (
              <span className="font-sans text-lg text-forest/40 line-through">₹{item.originalPrice}</span>
            )}
            <div className="bg-white px-3 py-1 rounded-full font-mono text-xs uppercase font-bold text-forest">
              {item.condition}
            </div>
          </div>

          <div className="bg-cream p-6 rounded-3xl border border-forest/10 mb-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Brand</span>
              <span className="font-sans font-medium text-forest">{item.brand}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Size</span>
              <span className="font-sans font-medium text-forest">{item.size}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Material</span>
              <span className="font-sans font-medium text-forest">{item.material}</span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase text-forest/50 mb-1">Color</span>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border border-forest/20" style={{ backgroundColor: item.colorHex }}></div>
                <span className="font-sans font-medium text-forest text-sm truncate">{item.colorName}</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="font-sans font-medium text-forest mb-2">Description</h3>
            <p className="font-sans text-forest/80 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Seller Card */}
          <div className="bg-white p-4 rounded-2xl border border-sand flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center font-serif text-xl text-cream"
                style={{ backgroundColor: item.sellerAvatarColor }}
              >
                {item.sellerName.charAt(0)}
              </div>
              <div>
                <p className="font-sans font-medium text-forest">{item.sellerName}</p>
                <p className="font-sans text-xs text-forest/60">{item.location} • ★ {item.sellerRating.toFixed(1)}</p>
              </div>
            </div>
            <button className="text-forest hover:text-leaf transition-colors p-2 bg-cream rounded-full">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>

          {/* Impact Panel */}
          <div className="bg-leaf text-cream p-6 rounded-3xl mb-8 flex justify-around">
            <div className="text-center">
              <Leaf className="w-6 h-6 mx-auto mb-2 opacity-80" />
              <div className="font-serif text-2xl mb-1">{item.co2SavedKg} kg</div>
              <div className="font-mono text-[10px] uppercase opacity-70">CO₂ Saved</div>
            </div>
            <div className="w-px bg-white/20"></div>
            <div className="text-center">
              <Droplets className="w-6 h-6 mx-auto mb-2 opacity-80" />
              <div className="font-serif text-2xl mb-1">{item.waterSavedL} L</div>
              <div className="font-mono text-[10px] uppercase opacity-70">Water Saved</div>
            </div>
          </div>

          <div className="mt-auto space-y-4">
            {isRequesting ? (
              <div className="bg-white p-4 rounded-2xl border border-leaf shadow-sm">
                <p className="font-mono text-xs uppercase text-forest/70 mb-2">Message to seller</p>
                <textarea 
                  value={requestMsg}
                  onChange={e => setRequestMsg(e.target.value)}
                  className="w-full bg-cream rounded-xl p-3 font-sans text-sm focus:outline-none focus:ring-1 focus:ring-leaf resize-none mb-3"
                  rows={2}
                />
                <div className="flex gap-2">
                  <button onClick={() => setIsRequesting(false)} className="px-4 py-2 text-sm text-forest bg-sand rounded-xl hover:bg-sand/80">Cancel</button>
                  <button onClick={handleSendRequest} className="flex-1 px-4 py-2 text-sm bg-forest text-cream rounded-xl hover:bg-leaf">Send Request</button>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsRequesting(true)}
                className="w-full bg-forest text-cream py-4 rounded-xl font-sans text-lg font-medium hover:bg-leaf transition-colors shadow-paper"
              >
                Request this item
              </button>
            )}
            
            <button 
              onClick={() => toggleSaveItem(item.id)}
              className={cn(
                "w-full py-4 rounded-xl font-sans text-lg font-medium border-2 transition-colors flex items-center justify-center gap-2",
                isSaved ? "border-terracotta text-terracotta bg-terracotta/5" : "border-forest/20 text-forest hover:border-forest"
              )}
            >
              <Heart className={cn("w-5 h-5", isSaved && "fill-terracotta")} />
              {isSaved ? "Saved to your list" : "Save for later"}
            </button>
          </div>
        </div>
      </div>
      
      {/* More items carousels could go here */}

    </div>
  );
};

export default ItemDetail;
