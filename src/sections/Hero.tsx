import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  Hanger,
  Jacket,
  Dress,
  Jeans,
  Tshirt,
  Scarf,
  Sneaker,
  FoldedStack,
  SwapBox,
} from '../components/illustrations/Garments';

const GarmentItem = ({
  Garment,
  delay,
  label,
  x,
  y,
  rotate,
  sizeClass = 'w-[82px] h-[106px]',
}: {
  Garment: React.ComponentType<{ className?: string; fill?: string }>;
  delay: number;
  label: string;
  x: string;
  y: string;
  rotate: number;
  sizeClass?: string;
}) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tween = gsap.to(itemRef.current, {
      rotation: rotate > 0 ? rotate - 5 : rotate + 5,
      transformOrigin: 'top center',
      duration: 2.2 + delay,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay,
    });
    return () => {
      tween.kill();
    };
  }, [delay, rotate]);

  const handleMouseEnter = () => {
    gsap.to(itemRef.current, { rotation: rotate + 14, duration: 0.5, ease: 'back.out(2)' });
  };

  const handleMouseLeave = () => {
    gsap.to(itemRef.current, { rotation: rotate, duration: 0.5, ease: 'back.out(1)' });
  };

  return (
    <div className="absolute" style={{ left: x, top: y, transform: 'translateX(-50%)' }}>
      <div
        ref={itemRef}
        className="group cursor-pointer"
        style={{ transform: `rotate(${rotate}deg)` }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative flex flex-col items-center">
          <Hanger className="z-10 -mb-2.5 w-11 h-7" />
          <Garment className={`z-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_6px_10px_rgba(22,56,43,0.1)] ${sizeClass}`} />

          {/* Sticker Tag */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0 z-20 pointer-events-none">
            <div className="bg-cream border border-forest px-2.5 py-0.5 rounded-sm shadow-paper font-mono text-[11px] uppercase tracking-wider text-forest whitespace-nowrap flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-terracotta"></div>
              {label}
            </div>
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
      gsap.fromTo(
        chars,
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
    <section className="relative min-h-screen pt-32 pb-10 flex flex-col justify-between overflow-x-clip">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-30 my-auto">
        {/* Left: Copy */}
        <div className="flex flex-col items-start">
          <h1
            ref={headlineRef}
            className="font-serif text-6xl md:text-7xl lg:text-8xl text-forest leading-[0.9] tracking-tight mb-6"
          >
            <div className="overflow-hidden pb-2">{wrapChars('Clothes you')}</div>
            <div className="overflow-hidden pb-2">{wrapChars("don't need.")}</div>
            <div className="overflow-hidden pb-2">
              <span className="italic text-leaf pr-4 relative">
                {wrapChars('Lives')}
                {/* Looping thread effect around "Lives" - simplified as SVG background */}
                <svg
                  className="absolute -inset-4 w-[120%] h-[140%] -z-10 pointer-events-none"
                  viewBox="0 0 100 50"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M10,25 C10,5 90,5 90,25 C90,45 10,45 10,25"
                    fill="none"
                    stroke="#E2704A"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="opacity-50"
                  />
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
            <Link
              to="/add-clothes"
              className="inline-block bg-forest text-cream font-sans text-lg font-medium py-4 px-8 rounded-full hover:bg-leaf transition-all duration-300 shadow-paper hover:-translate-y-1 relative overflow-hidden group"
            >
              <span className="relative z-10">Add your clothes</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-cream/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_ease-in-out_infinite]"></div>
            </Link>
          </div>
        </div>

        {/* Right: Illustrated Closet Rack */}
        <div className="relative h-[500px] w-full hidden md:flex items-center justify-center">
          {/* Warm Sunlit Arch Frame */}
          <div className="relative w-full max-w-[500px] h-[470px] rounded-t-[240px] rounded-b-[44px] bg-sand/50 border-2 border-forest/15 shadow-paper">
            {/* Inner subtle stitched arch */}
            <div className="absolute inset-3 rounded-t-[230px] rounded-b-[36px] border-2 border-dashed border-forest/10 pointer-events-none" />

            {/* Decorative Circular Thread Arc */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
              viewBox="0 0 500 470"
              fill="none"
            >
              <circle
                cx="250"
                cy="240"
                r="165"
                stroke="#E2704A"
                strokeWidth="2"
                strokeDasharray="6 8"
              />
              {/* Subtle botanical leaf accents */}
              <path
                d="M72 185C58 175 56 155 70 148C82 156 83 174 72 185Z"
                fill="#2F8F5B"
                fillOpacity="0.25"
                stroke="#16382B"
                strokeWidth="1.5"
              />
              <path
                d="M428 165C442 155 444 135 430 128C418 136 417 154 428 165Z"
                fill="#C5E063"
                fillOpacity="0.45"
                stroke="#16382B"
                strokeWidth="1.5"
              />
            </svg>

            {/* Standing Rack Frame */}
            <div className="absolute inset-x-10 top-24 bottom-12">
              {/* Left & Right Upright Poles */}
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-forest/35 rounded-full" />
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-forest/35 rounded-full" />

              {/* Rack Feet */}
              <div className="absolute -left-2 bottom-0 w-6 h-2 bg-forest/45 rounded-full" />
              <div className="absolute -right-2 bottom-0 w-6 h-2 bg-forest/45 rounded-full" />

              {/* Top Hanging Rail */}
              <div className="absolute top-0 -left-3 -right-3 h-2.5 bg-forest/40 rounded-full flex items-center justify-between">
                <div className="w-3.5 h-3.5 rounded-full bg-forest border-2 border-cream -ml-1" />
                <div className="w-3.5 h-3.5 rounded-full bg-forest border-2 border-cream -mr-1" />
              </div>

              {/* Hanging Garments */}
              <GarmentItem
                Garment={Jacket}
                label="Resell"
                delay={0.1}
                x="15%"
                y="4px"
                rotate={-2}
                sizeClass="w-[86px] h-[112px]"
              />
              <GarmentItem
                Garment={Tshirt}
                label="Donate"
                delay={0.3}
                x="33%"
                y="4px"
                rotate={3}
                sizeClass="w-[78px] h-[92px]"
              />
              <GarmentItem
                Garment={Jeans}
                label="Upcycle"
                delay={0.2}
                x="51%"
                y="4px"
                rotate={-1}
                sizeClass="w-[70px] h-[132px]"
              />
              <GarmentItem
                Garment={Dress}
                label="Reuse"
                delay={0.5}
                x="70%"
                y="4px"
                rotate={3}
                sizeClass="w-[80px] h-[122px]"
              />
              <GarmentItem
                Garment={Scarf}
                label="Recycle"
                delay={0.4}
                x="87%"
                y="4px"
                rotate={-3}
                sizeClass="w-[46px] h-[112px]"
              />

              {/* Bottom Shelf + Items */}
              <div className="absolute left-2 right-2 bottom-5">
                <div className="flex items-end justify-around px-2 -mb-1">
                  <FoldedStack className="w-[84px] h-[60px] hover:-translate-y-1 transition-transform" />
                  <Sneaker className="w-[76px] h-[44px] hover:-translate-y-1 transition-transform" />
                  <SwapBox className="w-[74px] h-[60px] hover:-translate-y-1 transition-transform" />
                </div>
                <div className="h-2.5 bg-forest/30 rounded-full border border-forest/20" />
              </div>
            </div>

            {/* Floating Paper Badges */}
            <div
              className="absolute -top-3 right-6 bg-lime border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase text-forest shadow-[4px_4px_0px_#16382B] rotate-6 animate-bounce"
              style={{ animationDuration: '3s' }}
            >
              Free to list
            </div>
            <div
              className="absolute bottom-6 -left-4 bg-terracotta text-cream border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase shadow-[4px_4px_0px_#16382B] -rotate-3 animate-bounce"
              style={{ animationDuration: '4s', animationDelay: '1s' }}
            >
              5 ways to reuse
            </div>
            <div
              className="absolute top-[56%] -right-5 bg-cream border border-forest px-4 py-2 rounded-full font-mono text-xs uppercase text-forest shadow-[4px_4px_0px_#16382B] rotate-3 animate-bounce"
              style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}
            >
              Less waste
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative mt-16 left-[-10%] w-[120%] -rotate-2 bg-leaf text-cream py-4 overflow-hidden shadow-paper z-20">
        <div className="flex w-max animate-[marquee_20s_linear_infinite]">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-8 px-4 font-serif text-2xl uppercase tracking-widest whitespace-nowrap"
            >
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
