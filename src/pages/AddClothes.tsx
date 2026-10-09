import { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, ArrowRight, ArrowLeft, Image as ImageIcon, Tag, Heart, RefreshCw, Scissors, Recycle, CheckCircle } from 'lucide-react';
import { useStore, Pathway } from '../store';
import { GarmentArt } from '../components/illustrations/GarmentArt';
import { ngos, dropOffs, upcycleIdeas } from '../data/mockData';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const steps = ['Photo', 'Details', 'Pathways', 'Review'];
const categories = ['Women', 'Men', 'Kids', 'Shoes', 'Accessories'];
const conditions = ['Like new', 'Good', 'Fair'];
const colorsList = [
  { name: 'Forest', hex: '#16382B' }, { name: 'Terracotta', hex: '#E2704A' }, { name: 'Sky', hex: '#6CB6E8' },
  { name: 'Marigold', hex: '#F2B632' }, { name: 'Lime', hex: '#9CCB3B' }, { name: 'Ink', hex: '#1B1B18' },
  { name: 'Cream', hex: '#F7F2E8' }, { name: 'White', hex: '#FFFFFF' }
];

export const AddClothes = () => {
  const { user, addItem, addToast } = useStore();
  const navigate = useNavigate();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Form State
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [useIllustration, setUseIllustration] = useState(false);
  
  const [details, setDetails] = useState({
    title: '', category: 'Women', subcategory: '', brand: '', size: '', colorName: 'Forest', colorHex: '#16382B',
    material: '', condition: 'Good' as 'Like new'|'Good'|'Fair', description: '', originalPrice: ''
  });

  const [selectedPathway, setSelectedPathway] = useState<Pathway | null>(null);
  const [pathwayData, setPathwayData] = useState<any>({});

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/add-clothes' } } });
    }
  }, [user, navigate]);

  if (!user) return null;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate client side compression / URL generation
      const url = URL.createObjectURL(file);
      setPhotoUrl(url);
      setUseIllustration(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 0 && !photoUrl && !useIllustration) {
      addToast('Please upload a photo or choose illustration', 'error');
      return;
    }
    if (currentStep === 1 && (!details.title || !details.subcategory || !details.brand || !details.size)) {
      addToast('Please fill in all required fields', 'error');
      return;
    }
    if (currentStep === 2 && !selectedPathway) {
      addToast('Please select a pathway', 'error');
      return;
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0,0);
    } else {
      submitForm();
    }
  };

  const submitForm = () => {
    let price = 0;
    if (selectedPathway === 'Resell' && pathwayData.price) price = parseInt(pathwayData.price);
    
    addItem({
      title: details.title,
      category: details.category,
      subcategory: details.subcategory,
      brand: details.brand,
      size: details.size,
      condition: details.condition,
      colorName: details.colorName,
      colorHex: details.colorHex,
      price,
      originalPrice: details.originalPrice ? parseInt(details.originalPrice) : undefined,
      material: details.material,
      description: details.description,
      sellerId: user.id,
      sellerName: user.name,
      sellerAvatarColor: user.avatarColor,
      sellerRating: 5.0,
      location: 'Local',
      tags: [details.category.toLowerCase(), details.subcategory.toLowerCase()],
      pathway: selectedPathway!,
      co2SavedKg: Math.floor(Math.random() * 10) + 2,
      waterSavedL: Math.floor(Math.random() * 1000) + 500,
      status: selectedPathway === 'Donate' ? 'Donated' : (selectedPathway === 'Recycle' ? 'Recycled' : 'Listed'),
      photoUrl: photoUrl || undefined
    });

    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#C5E063', '#2F8F5B', '#E2704A'] });
    setIsSuccess(true);
  };

  // Suggest pathways logic
  const getPathwayMatch = (pathway: Pathway) => {
    if (pathway === 'Resell') return details.condition === 'Like new' ? 98 : details.condition === 'Good' ? 70 : 10;
    if (pathway === 'Donate') return details.condition === 'Good' || details.condition === 'Like new' ? 90 : 30;
    if (pathway === 'Upcycle') return details.condition === 'Fair' ? 95 : 40;
    if (pathway === 'Recycle') return details.condition === 'Fair' ? 80 : 20;
    if (pathway === 'Reuse') return 75;
    return 50;
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-cream flex flex-col items-center px-6">
        <Helmet><title>Success - Clova</title></Helmet>
        <div className="w-24 h-24 bg-leaf rounded-full flex items-center justify-center mb-8 shadow-paper text-cream">
          <CheckCircle className="w-12 h-12" />
        </div>
        <h1 className="font-serif text-5xl text-forest mb-4 text-center">Item successfully added!</h1>
        <p className="font-sans text-xl text-forest/70 mb-12 text-center max-w-md">
          Your item is now part of the circular economy. Thank you for making a difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <button onClick={() => { setIsSuccess(false); setCurrentStep(0); setPhotoUrl(''); setDetails({...details, title:''}); }} className="flex-1 py-4 bg-white border border-forest/20 text-forest rounded-full font-medium hover:border-forest text-center">Add Another</button>
          <button onClick={() => navigate('/my-clothes')} className="flex-1 py-4 bg-forest text-cream rounded-full font-medium hover:bg-leaf text-center">View in My Clothes</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-32 bg-sand">
      <Helmet><title>Add Clothes - Clova</title></Helmet>
      
      {/* Thread Progress */}
      <div className="max-w-4xl mx-auto px-6 mb-12">
        <div className="flex justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-forest/10 -z-10 -translate-y-1/2" />
          <motion.div 
            className="absolute top-1/2 left-0 h-0.5 bg-leaf -z-10 -translate-y-1/2 origin-left"
            initial={{ scaleX: 0 }} animate={{ scaleX: currentStep / (steps.length - 1) }} transition={{ duration: 0.5 }}
          />
          {steps.map((step, i) => (
            <div key={step} className="flex flex-col items-center gap-2">
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-colors duration-500", i <= currentStep ? "bg-leaf text-forest shadow-md border-2 border-cream" : "bg-cream text-forest/40 border-2 border-forest/10")}>
                {i + 1}
              </div>
              <span className={cn("font-sans text-xs font-medium hidden sm:block", i <= currentStep ? "text-forest" : "text-forest/40")}>{step}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: PHOTO */}
          {currentStep === 0 && (
            <motion.div key="step1" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="bg-cream rounded-4xl p-8 md:p-12 shadow-paper border border-forest/10">
              <h2 className="font-serif text-4xl text-forest mb-2">Snap a photo</h2>
              <p className="font-sans text-forest/70 mb-8">Upload a clear photo of your item so others can see it.</p>
              
              <div className="relative mb-8">
                {photoUrl ? (
                  <div className="relative rounded-3xl overflow-hidden aspect-video bg-sand/50 group border border-forest/10">
                    <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                    <button onClick={() => setPhotoUrl('')} className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-terracotta hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                ) : useIllustration ? (
                  <div className="relative rounded-3xl overflow-hidden aspect-video bg-white flex flex-col items-center justify-center border-2 border-leaf border-dashed">
                    <ImageIcon className="w-12 h-12 text-leaf mb-2" />
                    <p className="font-sans font-medium text-forest">Using vector illustration</p>
                    <button onClick={() => setUseIllustration(false)} className="text-sm text-forest/50 underline mt-2">Change</button>
                  </div>
                ) : (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-3xl aspect-video bg-white border-2 border-forest/20 border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-leaf hover:bg-white/80 transition-colors"
                  >
                    <Upload className="w-10 h-10 text-forest/40 mb-4" />
                    <p className="font-sans font-medium text-forest mb-1">Click to upload or drag and drop</p>
                    <p className="font-sans text-sm text-forest/50">PNG, JPG up to 5MB</p>
                    <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handlePhotoUpload} />
                  </div>
                )}
              </div>
              
              {!photoUrl && !useIllustration && (
                <div className="text-center">
                  <button onClick={() => setUseIllustration(true)} className="font-sans text-sm text-forest/70 hover:text-forest underline">
                    Skip photo, use an illustration instead
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* STEP 2: DETAILS */}
          {currentStep === 1 && (
            <motion.div key="step2" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="bg-cream rounded-4xl p-8 md:p-12 shadow-paper border border-forest/10">
              <h2 className="font-serif text-4xl text-forest mb-8">Item Details</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Title *</label>
                  <input type="text" value={details.title} onChange={e => setDetails({...details, title: e.target.value})} placeholder="e.g. Vintage Denim Jacket" className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Category *</label>
                    <select value={details.category} onChange={e => setDetails({...details, category: e.target.value})} className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest">
                      {categories.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Type *</label>
                    <input type="text" value={details.subcategory} onChange={e => setDetails({...details, subcategory: e.target.value})} placeholder="e.g. Jacket" className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Brand *</label>
                    <input type="text" value={details.brand} onChange={e => setDetails({...details, brand: e.target.value})} placeholder="e.g. Zara" className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Size *</label>
                    <input type="text" value={details.size} onChange={e => setDetails({...details, size: e.target.value})} placeholder="e.g. M" className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest" />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-forest/70 mb-3">Condition *</label>
                  <div className="grid grid-cols-3 gap-3">
                    {conditions.map(cond => (
                      <button 
                        key={cond} type="button" onClick={() => setDetails({...details, condition: cond as any})}
                        className={cn("py-3 rounded-xl font-sans text-sm font-medium border-2 transition-colors", details.condition === cond ? "bg-leaf/10 border-leaf text-leaf" : "bg-white border-sand text-forest hover:border-forest/30")}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-forest/70 mb-3">Color</label>
                  <div className="flex flex-wrap gap-3">
                    {colorsList.map(c => (
                      <button 
                        key={c.name} type="button" onClick={() => setDetails({...details, colorName: c.name, colorHex: c.hex})}
                        className={cn("w-10 h-10 rounded-full border-4 transition-transform", details.colorHex === c.hex ? "border-leaf scale-110" : "border-transparent hover:scale-110")}
                        style={{ backgroundColor: c.hex }}
                        title={c.name}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Description</label>
                  <textarea value={details.description} onChange={e => setDetails({...details, description: e.target.value})} rows={3} placeholder="Tell us about this item..." className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest resize-none" />
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: PATHWAYS */}
          {currentStep === 2 && (
            <motion.div key="step3" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="space-y-6">
              
              <div className="bg-cream rounded-4xl p-8 shadow-paper border border-forest/10 text-center mb-8">
                <h2 className="font-serif text-3xl text-forest mb-2">Explore Pathways</h2>
                <p className="font-sans text-forest/70">Based on your item's condition ({details.condition}), here are the best options.</p>
              </div>

              {(['Resell', 'Donate', 'Reuse', 'Upcycle', 'Recycle'] as Pathway[]).sort((a,b) => getPathwayMatch(b) - getPathwayMatch(a)).map(path => {
                const matchScore = getPathwayMatch(path);
                const isSelected = selectedPathway === path;
                
                return (
                  <div key={path} className={cn("bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden", isSelected ? "border-leaf shadow-md" : "border-sand opacity-80 hover:opacity-100 hover:border-forest/30 cursor-pointer")} onClick={() => !isSelected && setSelectedPathway(path)}>
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white", `bg-pathways-${path.toLowerCase()}`)}>
                          {path === 'Resell' ? <Tag /> : path === 'Donate' ? <Heart /> : path === 'Reuse' ? <RefreshCw /> : path === 'Upcycle' ? <Scissors /> : <Recycle />}
                        </div>
                        <div>
                          <h3 className="font-serif text-2xl text-forest">{path}</h3>
                          <p className="font-sans text-sm text-forest/60">{matchScore}% Match</p>
                        </div>
                      </div>
                      <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center", isSelected ? "border-leaf bg-leaf text-white" : "border-sand")}>
                        {isSelected && <CheckCircle className="w-4 h-4" />}
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-sand bg-sand/10 px-6 py-6">
                          {path === 'Resell' && (
                            <div>
                              <p className="font-sans text-sm text-forest mb-4">Set a price for your item. Based on similar {details.brand} items in {details.condition} condition, we suggest ₹800 - ₹1200.</p>
                              <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Your Price (₹)</label>
                              <input type="number" placeholder="999" value={pathwayData.price || ''} onChange={e => setPathwayData({...pathwayData, price: e.target.value})} className="w-full max-w-xs bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest" />
                            </div>
                          )}
                          {path === 'Donate' && (
                            <div>
                              <p className="font-sans text-sm text-forest mb-4">Choose an NGO to receive this item.</p>
                              <select value={pathwayData.ngoId || ''} onChange={e => setPathwayData({...pathwayData, ngoId: e.target.value})} className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest mb-4">
                                <option value="">Select NGO</option>
                                {ngos.map(n => <option key={n.id} value={n.id}>{n.name} ({n.city})</option>)}
                              </select>
                            </div>
                          )}
                          {path === 'Upcycle' && (
                            <div>
                              <p className="font-sans text-sm text-forest mb-4">We found 3 upcycle ideas for this material.</p>
                              <div className="space-y-3">
                                {upcycleIdeas.slice(0,3).map(idea => (
                                  <div key={idea.id} className="bg-white p-4 rounded-xl border border-sand flex justify-between items-center">
                                    <span className="font-sans font-medium text-forest">{idea.title}</span>
                                    <span className="text-xs bg-sand px-2 py-1 rounded-md text-forest">{idea.difficulty}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          {path === 'Recycle' && (
                            <div>
                              <p className="font-sans text-sm text-forest mb-4">Drop off at the nearest textile recycling bin.</p>
                              <div className="bg-white p-4 rounded-xl border border-sand mb-2">
                                <span className="font-sans font-medium text-forest block">{dropOffs[0].name}</span>
                                <span className="text-xs text-forest/60">{dropOffs[0].hours}</span>
                              </div>
                            </div>
                          )}
                          {path === 'Reuse' && (
                            <p className="font-sans text-sm text-forest">This item will be listed for free on the marketplace for locals to claim.</p>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* STEP 4: REVIEW */}
          {currentStep === 3 && (
            <motion.div key="step4" initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-20 }} className="bg-cream rounded-4xl p-8 md:p-12 shadow-paper border border-forest/10">
              <h2 className="font-serif text-4xl text-forest mb-8">Ready to list</h2>
              
              <div className="flex flex-col md:flex-row gap-8 mb-8">
                <div className="w-full md:w-1/3 aspect-[4/5] rounded-3xl overflow-hidden bg-white border border-sand relative">
                  {photoUrl ? <img src={photoUrl} className="w-full h-full object-cover" /> : <GarmentArt item={details as any} fill={details.colorHex} />}
                  <div className={cn("absolute top-3 right-3 px-3 py-1 rounded-full font-mono text-[10px] uppercase font-bold text-white", `bg-pathways-${selectedPathway?.toLowerCase()}`)}>
                    {selectedPathway}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-3xl text-forest mb-4">{details.title}</h3>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                    <div><span className="block text-xs text-forest/50">Brand</span><span className="font-sans font-medium text-forest">{details.brand}</span></div>
                    <div><span className="block text-xs text-forest/50">Size</span><span className="font-sans font-medium text-forest">{details.size}</span></div>
                    <div><span className="block text-xs text-forest/50">Condition</span><span className="font-sans font-medium text-forest">{details.condition}</span></div>
                    {selectedPathway === 'Resell' && <div><span className="block text-xs text-forest/50">Price</span><span className="font-sans font-medium text-leaf text-lg">₹{pathwayData.price || '0'}</span></div>}
                  </div>
                </div>
              </div>
              
              <label className="flex items-start gap-3 cursor-pointer p-4 bg-white rounded-xl border border-sand">
                <input type="checkbox" className="mt-1" defaultChecked />
                <span className="font-sans text-sm text-forest/80 leading-snug">I confirm that the details provided are accurate and the item matches the condition described.</span>
              </label>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <button 
            onClick={() => currentStep > 0 && setCurrentStep(c => c - 1)} 
            className={cn("px-6 py-4 rounded-full font-sans font-medium flex items-center gap-2 transition-opacity", currentStep === 0 ? "opacity-0 pointer-events-none" : "bg-white border border-sand text-forest hover:border-forest/40")}
          >
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          
          <button 
            onClick={handleNext}
            className="px-8 py-4 bg-forest text-cream rounded-full font-sans font-medium hover:bg-leaf transition-colors flex items-center gap-2 shadow-md"
          >
            {currentStep === steps.length - 1 ? 'Publish Item' : 'Continue'} 
            {currentStep < steps.length - 1 && <ArrowRight className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddClothes;
