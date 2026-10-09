import { Helmet } from 'react-helmet-async';
import { ngos } from '../data/mockData';
import { Recycle, Globe, Users, TrendingDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ceoImg from '../utility/CEO.png';
import ctoImg from '../utility/CTO.png';
import cmoImg from '../utility/CMO.png';
import cooImg from '../utility/COO.png';
const About = () => {
  return (
    <div className="bg-cream min-h-screen pt-32 pb-20">
      <Helmet>
        <title>About Us - Clova</title>
      </Helmet>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 text-center mb-32 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-forest leading-[1.1] mb-8">
            Every piece of clothing deserves <span className="italic text-leaf">more</span> than one life.
          </h1>
          <p className="font-sans text-xl md:text-2xl text-forest/70 text-balance mx-auto max-w-2xl">
            We're building the infrastructure to make circular fashion not just possible, but completely effortless for everyone.
          </p>
        </motion.div>

        <div className="absolute -top-10 -left-10 w-32 h-32 bg-lime/20 rounded-full blur-2xl -z-10"></div>
        <div className="absolute top-20 -right-10 w-40 h-40 bg-terracotta/10 rounded-full blur-2xl -z-10"></div>
      </section>

      {/* Timeline */}
      <section className="max-w-3xl mx-auto px-6 mb-32 relative">
        <h2 className="font-mono text-sm uppercase tracking-widest text-leaf mb-12 text-center">Our Journey</h2>
        
        <div className="relative border-l-2 border-dashed border-terracotta/30 ml-4 md:ml-1/2 space-y-16 py-8">
          {[
            { year: '2023', title: 'The Realization', text: 'After volunteering at a textile sorting facility, our founders saw the sheer volume of wearable clothes being downcycled.' },
            { year: '2024', title: 'Building the Pathways', text: 'We partnered with 8 local NGOs and recycling plants to map out actual destinations for different textile grades.' },
            { year: '2025', title: 'Clova Launches', text: 'The platform goes live, connecting everyday consumers with the 5 pathways of circularity.' },
            { year: '2026', title: '1 Million Items', text: 'Our community diverted 1,000,000 items from landfills, saving millions of litres of water.' }
          ].map((milestone, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute w-4 h-4 rounded-full bg-terracotta -left-[9px] top-1.5 shadow-[0_0_0_4px_#F7F2E8]"></div>
              <span className="font-mono text-xs font-bold text-terracotta bg-terracotta/10 px-2 py-1 rounded-sm mb-2 inline-block">{milestone.year}</span>
              <h3 className="font-serif text-2xl text-forest mb-2">{milestone.title}</h3>
              <p className="font-sans text-forest/70">{milestone.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-forest text-cream py-32 mb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl mb-4">What drives us.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Recycle, title: 'Zero Waste', text: 'We aim to keep 100% of uploaded textiles out of landfills.' },
              { icon: Globe, title: 'Local First', text: 'Optimizing for local pathways to reduce shipping emissions.' },
              { icon: Users, title: 'Community', text: 'Building a network of conscious consumers and creators.' },
              { icon: TrendingDown, title: 'Impact Driven', text: 'Measuring our success by the resources we save, not just sales.' }
            ].map((val, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-cream/5 border border-cream/10 p-8 rounded-3xl"
              >
                <val.icon className="w-10 h-10 text-lime mb-6" />
                <h3 className="font-sans text-xl font-medium mb-3">{val.title}</h3>
                <p className="font-sans text-cream/60">{val.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="text-center mb-16">
          <h2 className="font-mono text-sm uppercase tracking-widest text-leaf mb-4">The Team</h2>
          <h3 className="font-serif text-5xl text-forest">Meet the stitchers.</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: 'Siddhi', role: 'CEO', img: ceoImg, color: '#E2704A' },
            { name: 'Jashan', role: 'CTO', img: ctoImg, color: '#6CB6E8' },
            { name: 'Udhav', role: 'CMO', img: cmoImg, color: '#F2B632' },
            { name: 'Priyanshu', role: 'COO', img: cooImg, color: '#9CCB3B' }
          ].map((member, i) => (
            <div key={i} className="text-center group">
              <div 
                className="w-32 h-32 md:w-48 md:h-48 rounded-full mx-auto mb-6 flex items-center justify-center font-serif text-5xl text-cream shadow-paper transition-transform duration-500 group-hover:scale-105 overflow-hidden border-4"
                style={{ borderColor: member.color, backgroundColor: member.color }}
              >
                <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
              </div>
              <h4 className="font-sans font-bold text-xl text-forest">{member.name}</h4>
              <p className="font-sans text-sm text-forest/60">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="bg-sand py-20 mb-32 border-y border-forest/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-10">
          <h2 className="font-serif text-3xl text-forest">Supported by amazing NGO partners</h2>
        </div>
        <div className="flex w-max animate-[marquee_20s_linear_infinite] gap-12 px-6">
          {[...ngos, ...ngos].map((ngo, i) => (
            <div key={i} className="font-sans font-bold text-2xl text-forest/40 uppercase tracking-wider">
              {ngo.name}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-5xl text-forest mb-8">Join the movement.</h2>
        <Link to="/login" className="bg-forest text-cream font-sans font-medium px-8 py-4 rounded-full inline-flex items-center gap-3 hover:bg-leaf transition-colors shadow-paper group">
          Create your account
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

    </div>
  );
};

export default About;
