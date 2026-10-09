import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const confettiRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || !confettiRef.current) return;

    const particles = confettiRef.current.children;
    
    gsap.set(particles, { opacity: 0, scale: 0, y: 50 });

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 60%",
      onEnter: () => {
        gsap.to(particles, {
          opacity: 1,
          scale: 1,
          y: () => gsap.utils.random(-200, 200),
          x: () => gsap.utils.random(-300, 300),
          rotation: () => gsap.utils.random(-360, 360),
          duration: 3,
          stagger: 0.1,
          ease: "power2.out",
        });
        
        // Float them afterwards
        gsap.to(particles, {
          y: "-=50",
          rotation: "+=20",
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: { each: 0.2, from: "random" },
          delay: 2
        });
      },
      once: true
    });
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <section ref={sectionRef} className="py-40 bg-leaf text-cream relative overflow-hidden flex flex-col items-center text-center">
      
      {/* Confetti container */}
      <div ref={confettiRef} className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="absolute w-8 h-8 flex items-center justify-center">
            {i % 3 === 0 ? (
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6 text-lime"><path d="M11 20A7 7 0 0 1 4 13V9l4 2 3-3 3 3 4-2v4a7 7 0 0 1-7 7z"></path></svg>
            ) : i % 3 === 1 ? (
               <div className="w-4 h-4 bg-terracotta rounded-full"></div>
            ) : (
               <div className="w-6 h-6 bg-pathways-reuse rounded-sm rotate-45"></div>
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 w-full">
        <h2 className="font-serif text-5xl md:text-7xl leading-[1.1] mb-12 text-balance">
          Ready to give your clothes a <span className="italic text-lime">better</span> next life?
        </h2>

        <div className="relative inline-block mb-24">
          <button className="bg-cream text-forest font-sans text-xl font-medium py-6 px-12 rounded-full hover:bg-white transition-all duration-300 shadow-[0_0_40px_rgba(247,242,232,0.3)] hover:-translate-y-1 hover:scale-105 flex items-center gap-3 group">
            Upload your first item
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          
          {/* Thread Knot/Bow SVG simulated around the button */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[150%] pointer-events-none -z-10">
            <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              {/* Bow loops */}
              <path d="M100 50 C 40 20, 20 80, 100 50" fill="none" stroke="#E2704A" strokeWidth="3" strokeLinecap="round" />
              <path d="M100 50 C 160 20, 180 80, 100 50" fill="none" stroke="#E2704A" strokeWidth="3" strokeLinecap="round" />
              {/* Tails */}
              <path d="M100 50 C 90 70, 70 90, 60 100" fill="none" stroke="#E2704A" strokeWidth="3" strokeLinecap="round" />
              <path d="M100 50 C 110 70, 130 90, 140 100" fill="none" stroke="#E2704A" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Newsletter */}
        <div className="max-w-md mx-auto bg-forest/20 p-8 rounded-3xl backdrop-blur-sm border border-cream/10">
          <h3 className="font-sans text-lg font-medium mb-2">Get tips on greener wardrobes</h3>
          <p className="font-sans text-sm text-cream/70 mb-6">Join our newsletter for weekly sustainability guides.</p>
          
          <form onSubmit={handleSubscribe} className="relative">
            <input 
              type="email" 
              placeholder="Your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/50 rounded-full py-4 pl-6 pr-32 focus:outline-none focus:border-lime transition-colors"
              required
            />
            <button 
              type="submit"
              className={cn(
                "absolute right-2 top-2 bottom-2 rounded-full px-6 font-sans font-medium text-sm transition-all duration-300 flex items-center justify-center",
                subscribed ? "bg-lime text-forest" : "bg-cream text-forest hover:bg-white"
              )}
            >
              {subscribed ? <Check className="w-4 h-4" /> : "Subscribe"}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default FinalCTA;
