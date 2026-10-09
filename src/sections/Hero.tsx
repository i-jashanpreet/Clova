import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Play } from 'lucide-react';
import { Hanger, Jacket, Dress, Jeans, Tshirt, Scarf } from '../components/illustrations/Garments';
import { cn } from '../lib/utils';

const GarmentItem = ({ Garment, delay, label, x, y, rotate }: any) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Pendulum animation
    gsap.to(itemRef.current, {
      rotation: rotate > 0 ? rotate - 5 : rotate + 5,
      transformOrigin: 'top center',
      duration: 2 + Math.random(),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: delay
    });
  }, []);

  const handleMouseEnter = () => {
    gsap.to(itemRef.current, { rotation: rotate + 15, duration: 0.5, ease: 'back.out(2)' });
  };
  
  const handleMouseLeave = () => {
    gsap.to(itemRef.current, { rotation: rotate, duration: 0.5, ease: 'back.out(1)' });
  };

  return (
    <div 
      ref={itemRef} 
      className="absolute group"
      style={{ left: x, top: y, rotate: `${rotate}deg` }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative flex flex-col items-center">
        <Hanger className="z-10 -mb-2" />
        <Garment className="z-0 transition-transform duration-300 group-hover:scale-105" />
        
        {/* Sticker Tag */}
        <div className="absolute top-1/2 left-full opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-2 -translate-y-1/2 rotate-6 z-20 pointer-events-none">
          <div className="bg-cream border border-forest px-3 py-1 rounded-sm shadow-paper font-mono text-xs uppercase tracking-wider text-forest whitespace-nowrap flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-terracotta"></div>
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};

const Hero = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const chars = headlineRef.current?.querySelectorAll('.char');
    if (chars) {
      gsap.fromTo(chars, 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.05, ease: 'power4.out', delay: 0.5 }
      );
    }
  }, []);

  const wrapChars = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block" style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
        {char}
      </span>
    ));
  };

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-20">
        
        {/* Left: Copy */}
        <div className="flex flex-col items-start">
          <h1 ref={headlineRef} className="font-serif text-6xl md:text-7xl lg:text-8xl text-forest leading-[0.9] tracking-tight mb-6">
            <div className="overflow-hidden pb-2">{wrapChars('Clothes you')}</div>
            <div className="overflow-hidden pb-2">{wrapChars('don\'t need.')}</div>
            <div className="overflow-hidden pb-2">
              <span className="italic text-leaf pr-4 relative">
                {wrapChars('Lives')}
                {/* Looping thread effect around "Lives" - simplified as SVG background */}
                <svg className="absolute -inset-4 w-[120%] h-[140%] -z-10 pointer-events-none" viewBox="0 0 100 50" preserveAspectRatio="none">
                  <path d="M10,25 C10,5 90,5 90,25 C90,45 10,45 10,25" fill="none" stroke="#E2704A" strokeWidth="2" strokeDasharray="4 4" className="opacity-50" />
                </svg>
              </span>
              {wrapChars('they')}
            </div>
            <div className="overflow-hidden pb-2">{wrapChars('still can.')}</div>
          </h1>
          
          <p className="font-sans text-xl md:text-2xl text-forest/80 max-w-md mb-10 text-balance">
            Upload your clothes to Clova and discover ways to resell, donate, reuse, upcycle or recycle them.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="bg-forest text-cream font-sans text-lg font-medium py-4 px-8 rounded-full hover:bg-leaf transition-all duration-300 shadow-paper hover:-translate-y-1 relative overflow-hidden group">
              <span className="relative z-10">Add your clothes</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-cream/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]"></div>
            </button>
            
            <button className="bg-transparent text-forest border-2 border-forest/20 font-sans text-lg font-medium py-3.5 px-6 rounded-full hover:border-forest transition-all duration-300 flex items-center gap-2">
              <Play className="w-5 h-5 fill-forest" />
              See how it works
            </button>
          </div>
        </div>

        {/* Right: Illustration */}
        <div className="relative h-[500px] w-full hidden md:block">
          {/* Rail */}
          <div className="absolute top-20 left-10 right-10 h-2 bg-forest/20 rounded-full"></div>
          
          <GarmentItem Garment={Jacket} label="Resell" delay={0.1} x="15%" y="64px" rotate={-2} />
          <GarmentItem Garment={Tshirt} label="Donate" delay={0.3} x="35%" y="64px" rotate={3} />
          <GarmentItem Garment={Jeans} label="Upcycle" delay={0.2} x="50%" y="64px" rotate={-1} />
          <GarmentItem Garment={Dress} label="Reuse" delay={0.5} x="70%" y="64px" rotate={4} />
          <GarmentItem Garment={Scarf} label="Recycle" delay={0.4} x="85%" y="64px" rotate={-3} />
          
          {/* Floating Badges */}
          <div className="absolute top-10 right-10 bg-lime border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase shadow-[4px_4px_0px_#16382B] rotate-6 animate-bounce" style={{ animationDuration: '3s' }}>
            Free to list
          </div>
          <div className="absolute bottom-20 left-10 bg-terracotta text-cream border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase shadow-[4px_4px_0px_#16382B] -rotate-3 animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
            5 ways to reuse
          </div>
          <div className="absolute top-1/2 right-0 bg-cream border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase shadow-[4px_4px_0px_#16382B] rotate-3 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
            Less waste
          </div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="absolute bottom-10 left-[-10%] right-[-10%] w-[120%] -rotate-2 bg-leaf text-cream py-4 overflow-hidden shadow-paper z-20">
        <div className="flex w-max animate-[marquee_20s_linear_infinite]">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4 font-serif text-2xl uppercase tracking-widest whitespace-nowrap">
              <span>Resell</span> <span>✦</span>
              <span>Donate</span> <span>✦</span>
              <span>Reuse</span> <span>✦</span>
              <span>Upcycle</span> <span>✦</span>
              <span>Recycle</span> <span>✦</span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes shine {
          100% { transform: translateX(100%); }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
