import { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useStore, GarmentItem } from '../store';
import { GarmentArt } from '../components/illustrations/GarmentArt';
import { Edit2, Trash2, CheckCircle, Clock, Heart, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const MyClothes = () => {
  const { user, items, savedItems, requests, deleteItem, updateItem, addToast, toggleSaveItem } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('All');
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: location } });
    }
  }, [user, navigate]);

  if (!user) return null;

  const myItems = useMemo(() => items.filter(i => i.sellerId === user.id), [items, user.id]);
  
  // Calculate stats
  const stats = useMemo(() => {
    return {
      uploaded: myItems.length,
      listed: myItems.filter(i => i.status === 'Listed').length,
      donated: myItems.filter(i => i.status === 'Donated').length,
      co2: myItems.reduce((acc, curr) => acc + curr.co2SavedKg, 0),
      earnings: myItems.filter(i => i.status === 'Sold').reduce((acc, curr) => acc + curr.price, 0)
    };
  }, [myItems]);

  // Tab filtering
  const displayItems = useMemo(() => {
    if (activeTab === 'Saved') return items.filter(i => savedItems.includes(i.id));
    
    // For specific tabs, we might filter by status or pathway
    if (activeTab === 'All') return myItems;
    if (activeTab === 'Listed') return myItems.filter(i => i.status === 'Listed');
    if (activeTab === 'Donated') return myItems.filter(i => i.status === 'Donated' || i.pathway === 'Donate');
    if (activeTab === 'Drafts') return myItems.filter(i => i.status === 'Draft');
    if (activeTab === 'Upcycle') return myItems.filter(i => i.pathway === 'Upcycle');
    
    return myItems;
  }, [activeTab, myItems, savedItems, items]);

  const tabs = ['All', 'Listed', 'Donated', 'Upcycle', 'Drafts', 'Saved', 'Requests'];

  const handleDelete = () => {
    if (itemToDelete) {
      deleteItem(itemToDelete);
      addToast('Item deleted successfully', 'info');
      setItemToDelete(null);
    }
  };

  const markAsSold = (id: string) => {
    updateItem(id, { status: 'Sold' });
    addToast('Congratulations! Item marked as sold.', 'success');
  };

  return (
    <div className="bg-cream min-h-screen pt-24 pb-32">
      <Helmet>
        <title>My Clothes - Clova</title>
      </Helmet>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header & Stats */}
        <div className="mb-12">
          <h1 className="font-serif text-5xl text-forest mb-8">Hello, {user.name.split(' ')[0]}</h1>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
              <div className="font-serif text-4xl text-forest mb-1">{stats.uploaded}</div>
              <div className="font-mono text-[10px] uppercase text-forest/50">Items Uploaded</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
              <div className="font-serif text-4xl text-forest mb-1">{stats.listed}</div>
              <div className="font-mono text-[10px] uppercase text-forest/50">Active Listings</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
              <div className="font-serif text-4xl text-pathways-donate mb-1">{stats.donated}</div>
              <div className="font-mono text-[10px] uppercase text-forest/50">Items Donated</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm">
              <div className="font-serif text-4xl text-leaf mb-1">{stats.co2}</div>
              <div className="font-mono text-[10px] uppercase text-forest/50">kg CO₂ Saved</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-sand shadow-sm col-span-2 md:col-span-1">
              <div className="font-serif text-4xl text-forest mb-1">₹{stats.earnings}</div>
              <div className="font-mono text-[10px] uppercase text-forest/50">Earned</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-8 pb-2">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-3 rounded-full font-sans text-sm font-medium transition-all whitespace-nowrap",
                activeTab === tab 
                  ? "bg-forest text-cream shadow-md" 
                  : "bg-white text-forest border border-sand hover:border-forest/30"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'Requests' ? (
          <div className="space-y-4">
            {requests.filter(r => r.requesterId === user.id).map(req => {
              const item = items.find(i => i.id === req.itemId);
              if (!item) return null;
              return (
                <div key={req.id} className="bg-white p-6 rounded-3xl border border-sand flex items-center gap-6">
                  <div className="w-20 h-24 rounded-xl overflow-hidden shrink-0">
                    <GarmentArt item={item} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl text-forest mb-1">Request for: {item.title}</h3>
                    <p className="font-sans text-sm text-forest/70 mb-2">"{req.message}"</p>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-mono uppercase font-bold",
                        req.status === 'Pending' ? "bg-sand text-forest" : "bg-leaf/20 text-leaf"
                      )}>
                        {req.status}
                      </span>
                      <span className="text-xs text-forest/40">{new Date(req.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            {requests.filter(r => r.requesterId === user.id).length === 0 && (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-sand">
                <MessageCircle className="w-12 h-12 text-forest/20 mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-forest mb-2">No requests yet</h3>
                <p className="font-sans text-forest/60">Items you request from the marketplace will appear here.</p>
              </div>
            )}
          </div>
        ) : displayItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {displayItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="bg-white rounded-3xl p-4 shadow-sm border border-sand flex flex-col group"
                >
                  <div className="h-48 rounded-2xl mb-4 relative overflow-hidden bg-sand/30">
                    <GarmentArt item={item} />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-forest font-bold">
                      {item.status}
                    </div>
                    {item.status !== 'Draft' && (
                      <div className={cn("absolute bottom-2 right-2 px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider font-bold text-white", `bg-pathways-${item.pathway.toLowerCase()}`)}>
                        {item.pathway}
                      </div>
                    )}
                  </div>
                  
                  <div className="px-1 flex-1 flex flex-col">
                    <Link to={`/marketplace/${item.id}`} className="font-serif text-lg text-forest line-clamp-1 hover:text-leaf transition-colors mb-1">
                      {item.title}
                    </Link>
                    <p className="font-sans text-xs text-forest/50 mb-4 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {new Date(item.postedAt).toLocaleDateString()}
                    </p>
                    
                    <div className="mt-auto grid grid-cols-3 gap-2 border-t border-sand pt-4">
                      {activeTab === 'Saved' ? (
                        <button 
                          onClick={() => toggleSaveItem(item.id)}
                          className="col-span-3 py-2 bg-terracotta/10 text-terracotta rounded-xl font-sans text-sm font-medium hover:bg-terracotta/20 flex items-center justify-center gap-2"
                        >
                          <Heart className="w-4 h-4 fill-terracotta" /> Remove Saved
                        </button>
                      ) : (
                        <>
                          <button className="flex items-center justify-center bg-sand hover:bg-sand/80 text-forest rounded-xl py-2 transition-colors">
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => markAsSold(item.id)}
                            disabled={item.status === 'Sold'}
                            className="flex items-center justify-center bg-leaf/10 hover:bg-leaf/20 text-leaf rounded-xl py-2 transition-colors disabled:opacity-50"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => setItemToDelete(item.id)}
                            className="flex items-center justify-center bg-terracotta/10 hover:bg-terracotta/20 text-terracotta rounded-xl py-2 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-sand">
            <div className="w-24 h-24 bg-sand rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="font-serif text-4xl text-forest/40">?</span>
            </div>
            <h3 className="font-serif text-3xl text-forest mb-4">It's a bit empty here</h3>
            <p className="font-sans text-forest/70 mb-8 max-w-sm mx-auto">
              You don't have any items in this category yet. Time to give some clothes a second life!
            </p>
            <Link 
              to="/add-clothes"
              className="bg-forest text-cream font-sans font-medium px-8 py-3 rounded-full hover:bg-leaf transition-colors inline-block"
            >
              + Add Clothes
            </Link>
          </div>
        )}

      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {itemToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={() => setItemToDelete(null)} />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-cream p-8 rounded-3xl shadow-2xl relative z-10 max-w-sm w-full border border-sand"
            >
              <h3 className="font-serif text-2xl text-forest mb-2">Delete item?</h3>
              <p className="font-sans text-forest/70 mb-8">This action cannot be undone. The item will be permanently removed.</p>
              <div className="flex gap-4">
                <button onClick={() => setItemToDelete(null)} className="flex-1 py-3 rounded-xl border border-forest/20 text-forest font-medium hover:bg-white">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-3 rounded-xl bg-terracotta text-white font-medium hover:bg-terracotta/90">Delete</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyClothes;
