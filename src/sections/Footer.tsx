import React, { useEffect } from 'react';

const Footer = () => {

  // Removed GSAP animation to ensure wordmark is always visible

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-cream pt-20 pb-10 relative overflow-hidden border-t border-sand">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="relative w-6 h-6 bg-leaf rounded-full flex items-center justify-center overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-1 h-3 bg-cream rounded-full origin-bottom rotate-45"></div>
              </div>
              <span className="font-serif font-semibold text-2xl tracking-tight text-forest">Clova</span>
            </div>
            <p className="font-sans text-forest/70 text-sm max-w-xs text-balance">
              The circularity platform giving your clothes a better next life. Reduce waste, one garment at a time.
            </p>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-forest font-bold mb-6">Product</h4>
            <ul className="space-y-4 font-sans text-forest/80 text-sm">
              <li><a href="#" className="hover:text-leaf transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Pathways</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-forest font-bold mb-6">Company</h4>
            <ul className="space-y-4 font-sans text-forest/80 text-sm">
              <li><a href="#" className="hover:text-leaf transition-colors">About us</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Impact Report</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-forest font-bold mb-6">Social</h4>
            <ul className="space-y-4 font-sans text-forest/80 text-sm">
              <li><a href="#" className="hover:text-leaf transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-leaf transition-colors">LinkedIn</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-sand">
          <p className="font-sans text-sm text-forest/50">
            © {new Date().getFullYear()} Clova. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans text-sm text-forest/50">
            <a href="#" className="hover:text-forest transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-forest transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>

      {/* Back to top button */}
      <button 
        onClick={scrollToTop}
        className="absolute bottom-10 right-6 md:right-10 w-12 h-12 bg-leaf text-cream rounded-full flex items-center justify-center hover:bg-forest transition-colors z-20 shadow-paper group"
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 group-hover:-translate-y-1 transition-transform">
          <path d="M12 19V5M5 12l7-7 7 7"/>
        </svg>
      </button>

      {/* Giant Faint Wordmark */}
      <div className="absolute bottom-0 left-0 w-full text-center pointer-events-none select-none overflow-hidden flex items-end justify-center z-0">
        <span className="font-serif font-bold text-[22vw] leading-none text-forest opacity-15 translate-y-[15%]">
          CLOVA
        </span>
      </div>

    </footer>
  );
};

export default Footer;
