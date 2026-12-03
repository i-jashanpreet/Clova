import { useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import ToastContainer from './components/ui/ToastContainer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Marketplace from './pages/Marketplace';
import ItemDetail from './pages/ItemDetail';
import HowItWorks from './pages/HowItWorks';
import Garage from './pages/Garage';
import MyClothes from './pages/MyClothes';
import AddClothes from './pages/AddClothes';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

import { useStore } from './store';
import { initialMarketplaceItems } from './data/mockData';

gsap.registerPlugin(ScrollTrigger);

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

const AnimatedRoutes = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/marketplace" element={<PageTransition><Marketplace /></PageTransition>} />
        <Route path="/marketplace/:id" element={<PageTransition><ItemDetail /></PageTransition>} />
        <Route path="/how-it-works" element={<PageTransition><HowItWorks /></PageTransition>} />
        <Route path="/garage" element={<PageTransition><Garage /></PageTransition>} />
        <Route path="/my-clothes" element={<PageTransition><MyClothes /></PageTransition>} />
        <Route path="/add-clothes" element={<PageTransition><AddClothes /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const { items, setItems } = useStore();

  useEffect(() => {
    // Initialize mock data if empty
    if (items.length === 0) {
      setItems(initialMarketplaceItems);
    }
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0, 0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter>
        <div className="relative">
          <ToastContainer />
          <div className="fixed top-0 left-0 right-0 h-1 bg-leaf origin-left scale-x-0 z-[100]" id="scroll-progress"></div>

          <Navbar />
          
          <main className="min-h-screen">
            <AnimatedRoutes />
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
