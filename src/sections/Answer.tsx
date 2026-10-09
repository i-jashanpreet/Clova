import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Tag, Heart, RefreshCw, Scissors, Recycle } from 'lucide-react';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const pathways = [
  {
    title: 'Resell',
    color: 'bg-pathways-resell text-cream',
    textColor: 'text-pathways-resell',
    icon: Tag,
    desc: 'Turn your gently worn clothes into cash while keeping them in circulation.',
    bestFor: 'Like-new, branded items',
    stat: 'Earn up to 60% back',
    rotate: -2,
    hoverClass: 'hover:shadow-[0_0_40px_rgba(22,56,43,0.3)]',
    iconAnim: 'group-hover:animate-swing'
  },
  {
    title: 'Donate',
    color: 'bg-pathways-donate text-cream',
    textColor: 'text-pathways-donate',
    icon: Heart,
    desc: 'Give your clothes to someone in need through our verified charity partners.',
    bestFor: 'Good condition, everyday wear',
    stat: 'Supports 12+ causes',
    rotate: 1,
    hoverClass: 'hover:shadow-[0_0_40px_rgba(240,138,138,0.4)]',
    iconAnim: 'group-hover:animate-beat'
  },
  {
    title: 'Reuse',
    color: 'bg-pathways-reuse text-forest',
    textColor: 'text-pathways-reuse',
    icon: RefreshCw,
    desc: 'Pass it on through local community swaps and neighborhood groups.',
    bestFor: 'Kids clothes, basics',
    stat: 'Zero shipping needed',
    rotate: -1,
    hoverClass: 'hover:shadow-[0_0_40px_rgba(108,182,232,0.4)]',
    iconAnim: 'group-hover:animate-spin-slow'
  },
  {
    title: 'Upcycle',
    color: 'bg-pathways-upcycle text-forest',
    textColor: 'text-pathways-upcycle',
    icon: Scissors,
    desc: 'Send items to creators who transform old fabrics into completely new pieces.',
    bestFor: 'Damaged items with good fabric',
    stat: '100% unique results',
    rotate: 2,
    hoverClass: 'hover:shadow-[0_0_40px_rgba(242,182,50,0.4)]',
    iconAnim: 'group-hover:animate-snip'
  },
  {
    title: 'Recycle',
    color: 'bg-pathways-recycle text-forest',
    textColor: 'text-pathways-recycle',
    icon: Recycle,
    desc: 'Break down unwearable items into raw fibers for new textile manufacturing.',
    bestFor: 'Torn, stained, or worn out',
    stat: 'Zero waste to landfill',
    rotate: -3,
    hoverClass: 'hover:shadow-[0_0_40px_rgba(156,203,59,0.4)]',
    iconAnim: 'group-hover:animate-spin-slow'
  }
];

const Answer = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Removed GSAP horizontal scroll trigger to allow native horizontal swiping
  }, []);

  return (
    <section ref={sectionRef} className="h-screen bg-cream overflow-hidden flex flex-col justify-center relative">
      <div className="absolute top-20 left-0 right-0 px-6 max-w-7xl mx-auto">
        <h2 className="font-serif text-5xl md:text-6xl text-forest leading-[1.1]">
          One item.<br/>
          <span className="italic text-leaf">Five</span> possible next lives.
        </h2>
      </div>

      <div className="mt-32 w-full">
        <div ref={containerRef} className="flex gap-10 overflow-x-auto snap-x snap-mandatory hide-scrollbar px-6 lg:px-[max(5rem,calc((100vw-80rem)/2))] pb-12 pt-4">
          {pathways.map((path, i) => (
            <div 
              key={i} 
              className={cn(
                "pathway-card snap-center w-[80vw] lg:w-[35vw] flex-shrink-0 rounded-4xl p-8 lg:p-12 transition-all duration-500 group relative",
                path.color,
                path.hoverClass
              )}
              style={{ transform: `rotate(${path.rotate}deg)` }}
            >
              {/* Card content */}
              <div className="flex flex-col h-full justify-between">
                <div>
                  <div className="bg-white/20 backdrop-blur-sm w-20 h-20 rounded-full flex items-center justify-center mb-8">
                    <path.icon className={cn("w-10 h-10", path.iconAnim)} />
                  </div>
                  <h3 className="font-serif text-4xl mb-4">{path.title}</h3>
                  <p className="font-sans text-lg opacity-90 text-balance">{path.desc}</p>
                </div>
                
                <div className="mt-12 space-y-4">
                  <div>
                    <span className="font-mono text-xs uppercase opacity-70 block mb-1">Best for</span>
                    <span className="font-sans font-medium">{path.bestFor}</span>
                  </div>
                  <div className="bg-white/10 p-4 rounded-xl">
                    <span className="font-sans font-medium">{path.stat}</span>
                  </div>
                </div>
              </div>
              
              {/* Subtle thread connection decoration behind card */}
              <div className="absolute -inset-10 -z-10 pointer-events-none opacity-20">
                <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                  <path d="M0,50 Q50,0 100,50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes swing {
          0%, 100% { transform: rotate(-10deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes beat {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }
        @keyframes snip {
          0%, 100% { transform: rotate(0) scale(1); }
          50% { transform: rotate(-15deg) scale(0.9); }
        }
        .animate-swing { animation: swing 1s ease-in-out infinite; }
        .animate-beat { animation: beat 1s ease-in-out infinite; }
        .animate-snip { animation: snip 0.5s ease-in-out infinite; }
        .animate-spin-slow { animation: spin 4s linear infinite; }
      `}</style>
    </section>
  );
};

export default Answer;
