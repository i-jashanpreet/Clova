import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Counter = ({ end, duration = 2 }: { end: number, duration?: number }) => {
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

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const Impact = () => {
  return (
    <section className="py-32 bg-forest text-cream relative overflow-hidden">
      {/* Background Leaves floating up */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        {[...Array(10)].map((_, i) => (
          <svg key={i} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="absolute w-12 h-12 text-leaf animate-[float_10s_ease-in-out_infinite]" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${10 + Math.random() * 10}s`,
            transform: `rotate(${Math.random() * 360}deg)`
          }}>
            <path d="M11 20A7 7 0 0 1 4 13V9l4 2 3-3 3 3 4-2v4a7 7 0 0 1-7 7z"></path>
          </svg>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="font-serif text-5xl md:text-7xl mb-6">Our collective impact.</h2>
          <p className="font-sans text-xl text-cream/70 max-w-2xl mx-auto">Every item uploaded is a step towards a more circular future.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          <div>
            <div className="font-serif text-6xl md:text-7xl text-lime mb-4"><Counter end={14250} /></div>
            <p className="font-sans text-lg font-medium">Items given a new life</p>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-7xl text-pathways-reuse mb-4"><Counter end={8400} /></div>
            <p className="font-sans text-lg font-medium">kg of textile waste avoided</p>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-7xl text-pathways-donate mb-4"><Counter end={250000} /></div>
            <p className="font-sans text-lg font-medium">Litres of water saved</p>
          </div>
          <div>
            <div className="font-serif text-6xl md:text-7xl text-pathways-upcycle mb-4"><Counter end={3200} /></div>
            <p className="font-sans text-lg font-medium">Active members</p>
          </div>
        </div>
        
        <div className="text-center mt-16 opacity-50 font-mono text-xs uppercase tracking-widest">
          *Placeholder data for prototype
        </div>
      </div>
      
      <style>{`
        @keyframes float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100px) rotate(180deg); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Impact;
