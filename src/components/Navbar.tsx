import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, User as UserIcon } from 'lucide-react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  
  const { user, items, savedItems, logout } = useStore();
  
  const userItems = items.filter(i => i.sellerId === user?.id);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      const scrollProgress = document.getElementById('scroll-progress');
      if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (currentScrollY / docHeight) * 100;
        gsap.set(scrollProgress, { scaleX: progress / 100 });
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Garage', path: '/garage', badgeText: 'Soon' },
    { name: 'My Clothes', path: '/my-clothes', badge: userItems.length }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
        <nav className="bg-white/20 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_rgba(22,56,43,0.08)] rounded-full px-4 md:px-6 py-3 flex items-center justify-between w-full max-w-7xl">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group cursor-pointer z-10">
            <div className="relative w-6 h-6 bg-leaf rounded-full flex items-center justify-center overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-1 h-3 bg-cream rounded-full origin-bottom group-hover:rotate-45 transition-transform duration-300"></div>
            </div>
            <span className="font-serif font-semibold text-2xl tracking-tight text-forest hidden md:block">Clova</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1 relative z-0">
            {links.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "relative px-4 py-2 font-sans text-sm font-medium transition-colors",
                    isActive ? "text-cream" : "text-forest hover:text-leaf"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 bg-leaf rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {link.name}
                    {link.badgeText && (
                      <span
                        className={cn(
                          "text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded-full font-bold leading-none",
                          isActive
                            ? "bg-lime text-forest"
                            : "bg-pathways-upcycle/80 text-forest"
                        )}
                      >
                        {link.badgeText}
                      </span>
                    )}
                    {(link.badge ?? 0) > 0 && user && link.name === 'My Clothes' && (
                      <span className="bg-terracotta text-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                        {link.badge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4 z-10">
            {user ? (
              <div className="relative group cursor-pointer">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center text-cream font-serif shadow-sm border-2 border-transparent group-hover:border-leaf transition-colors"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="absolute top-full right-0 mt-2 w-48 bg-cream border border-sand rounded-2xl shadow-paper opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 flex flex-col">
                  <Link to="/my-clothes" className="px-4 py-2 hover:bg-white text-sm font-medium text-forest flex justify-between">
                    My Clothes
                  </Link>
                  <Link to="/my-clothes?tab=saved" className="px-4 py-2 hover:bg-white text-sm font-medium text-forest flex justify-between">
                    Saved Items
                    {savedItems.length > 0 && <span className="bg-terracotta text-cream text-xs px-1.5 rounded-full">{savedItems.length}</span>}
                  </Link>
                  <div className="h-px bg-sand my-1"></div>
                  <button onClick={handleLogout} className="px-4 py-2 hover:bg-white text-sm font-medium text-terracotta text-left">
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="font-sans text-sm font-medium text-forest hover:text-leaf transition-colors px-2">
                Login
              </Link>
            )}
            <Link to="/add-clothes" className="bg-forest text-cream font-sans text-sm font-medium py-2.5 px-5 rounded-full flex items-center gap-2 hover:bg-leaf transition-colors group">
              + Add Clothes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-forest z-10" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream flex flex-col pt-24 pb-6 px-6 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-6 w-full">
              {user && (
                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-sand">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-cream font-serif text-xl" style={{ backgroundColor: user.avatarColor }}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-sans font-medium text-forest">{user.name}</div>
                    <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-sm text-terracotta">Logout</button>
                  </div>
                </div>
              )}

              {links.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.05) }}
                >
                  <Link
                    to={link.path}
                    className={cn(
                      "font-serif text-4xl hover:text-leaf transition-colors flex items-center gap-3",
                      location.pathname === link.path ? "text-leaf" : "text-forest"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{link.name}</span>
                    {link.badgeText && (
                      <span className="bg-pathways-upcycle text-forest text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-bold">
                        {link.badgeText}
                      </span>
                    )}
                  </Link>
                </motion.div>
              ))}
              
              {!user && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link to="/login" className="font-serif text-4xl text-forest hover:text-leaf block" onClick={() => setIsOpen(false)}>
                    Login
                  </Link>
                </motion.div>
              )}
            </div>
            
            <div className="mt-auto pt-8">
              <Link to="/add-clothes" onClick={() => setIsOpen(false)} className="w-full bg-forest text-cream py-4 rounded-full font-medium text-lg flex justify-center items-center gap-2 shadow-paper hover:-translate-y-1 transition-transform">
                + Add Clothes
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
