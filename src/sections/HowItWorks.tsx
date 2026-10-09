import React from 'react';
import { Camera, CheckCircle, ListPlus, Send } from 'lucide-react';

const steps = [
  { num: "01", title: "Upload your clothes", icon: Camera, desc: "Snap a few photos of the garments you want to circulate." },
  { num: "02", title: "Tell us about them", icon: ListPlus, desc: "Add brand, size, and condition details to help us evaluate." },
  { num: "03", title: "Explore your options", icon: Send, desc: "We'll suggest the best pathways like resell, donate, or upcycle." },
  { num: "04", title: "Take action", icon: CheckCircle, desc: "Follow the simple steps to send off your items and make an impact." }
];

const HowItWorks = () => {
  return (
    <section className="py-32 bg-cream relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="font-serif text-5xl md:text-6xl text-forest">Four simple steps.</h2>
          <p className="font-sans text-xl text-forest/70 mt-6 max-w-2xl mx-auto">
            We've made the process as simple as possible. Just follow the instructions on your screen and you'll be done in minutes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          {/* Connecting dashed line for desktop */}
          <div className="hidden lg:block absolute top-12 left-24 right-24 h-0.5 border-t-2 border-dashed border-terracotta/20 -z-10"></div>
          
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 rounded-full bg-white border-2 border-terracotta/20 flex items-center justify-center mb-8 relative group-hover:border-terracotta transition-colors shadow-sm">
                <step.icon className="w-10 h-10 text-terracotta" />
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-leaf text-cream font-mono text-sm flex items-center justify-center font-bold border-2 border-cream">
                  {step.num}
                </div>
              </div>
              <h3 className="font-serif text-2xl text-forest mb-4">{step.title}</h3>
              <p className="font-sans text-forest/70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
