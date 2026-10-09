import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Jacket, Dress, Jeans, Tshirt, Scarf } from '../components/illustrations/Garments';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({ end, suffix = "", duration = 2 }: { end: number, suffix?: string, duration?: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let obj = { val: 0 };
    ScrollTrigger.create({
      trigger: ref.current,
      start: "top 80%",
      onEnter: () => {
        gsap.to(obj, {
          val: end,
          duration: duration,
          ease: "power2.out",
          onUpdate: () => setCount(Math.floor(obj.val))
        });
      },
      once: true
    });
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Problem = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pileRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!sectionRef.current || !pileRef.current) return;
    
    const items = pileRef.current.children;
    
    // Initial state for tumbling items (hidden high above)
    gsap.set(items, { 
      y: -800,
      x: () => gsap.utils.random(-100, 100),
      rotation: () => gsap.utils.random(-180, 180),
      opacity: 0
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 40%",
        scrub: 1,
      }
    });

    // Animate them falling one by one
    tl.to(items, {
      y: () => gsap.utils.random(0, 300),
      x: () => gsap.utils.random(-150, 150),
      rotation: () => gsap.utils.random(-40, 40),
      opacity: 1,
      duration: 1,
      stagger: 0.1,
      ease: "bounce.out"
    });

  }, []);

  const garments = [Jacket, Dress, Jeans, Tshirt, Scarf, Jacket, Tshirt, Jeans, Dress, Scarf, Tshirt, Jacket];

  return (
    <section ref={sectionRef} className="relative min-h-screen bg-sand overflow-hidden flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Content */}
        <div className="relative z-20">
          <div className="font-mono text-sm uppercase tracking-widest text-terracotta mb-6 flex items-center gap-4">
            <span>The Problem</span>
            <div className="h-px w-12 bg-terracotta/30"></div>
          </div>
          
          <h2 className="font-serif text-5xl md:text-6xl text-forest leading-[1.1] mb-12">
            One wardrobe.<br/>
            <span className="italic text-terracotta">Many clothes</span> we no longer wear.
          </h2>

          <div className="flex flex-col gap-6">
            <div className="bg-cream p-6 rounded-4xl stitched-border shadow-paper max-w-sm transform -rotate-2">
              <p className="font-sans text-forest mb-2">Average times an item is worn before being discarded</p>
              <div className="font-serif text-5xl text-terracotta"><Counter end={7} /></div>
              <p className="font-mono text-xs text-forest/50 mt-2 uppercase">*Placeholder data</p>
            </div>
            
            <div className="bg-cream p-6 rounded-4xl stitched-border shadow-paper max-w-sm ml-12 transform rotate-1">
              <p className="font-sans text-forest mb-2">Of global clothing production is never worn</p>
              <div className="font-serif text-5xl text-terracotta"><Counter end={30} suffix="%" /></div>
              <p className="font-mono text-xs text-forest/50 mt-2 uppercase">*Placeholder data</p>
            </div>
          </div>
        </div>

        {/* Right: The Pile */}
        <div className="relative h-[600px] w-full flex items-center justify-center">
          
          {/* Big Stat Circle */}
          <div className="absolute z-10 w-48 h-48 bg-terracotta text-cream rounded-full flex flex-col items-center justify-center text-center p-6 shadow-paper rotate-6 right-0 md:-right-10 top-20">
            <div className="font-serif text-6xl mb-1"><Counter end={85} suffix="%" /></div>
            <p className="font-sans text-xs font-medium leading-tight">of textiles end up in dumps</p>
            <p className="font-mono text-[8px] text-cream/70 mt-2 absolute bottom-4 uppercase">[Source needed]</p>
          </div>

          {/* Falling Garments */}
          <div ref={pileRef} className="absolute inset-0 flex items-end justify-center pb-20">
            {garments.map((Garment, i) => (
              <div key={i} className="absolute bottom-10 origin-center" style={{ left: '50%', marginLeft: '-40px' }}>
                <Garment fill={['#16382B', '#E2704A', '#6CB6E8', '#F2B632', '#9CCB3B'][i % 5]} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Problem;
