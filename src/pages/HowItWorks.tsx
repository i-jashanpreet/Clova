import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import HowItWorksSection from '../sections/HowItWorks';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';
import { Tag, Heart, RefreshCw, Scissors, Recycle, CheckCircle2, ArrowRight } from 'lucide-react';

const pathwaysDetails = [
  {
    title: 'Resell',
    icon: Tag,
    color: 'bg-pathways-resell text-cream',
    what: 'Sell your gently used, branded, or high-quality items to others.',
    bestFor: 'Like-new items, designer brands, vintage pieces with resale value.',
    how: 'We suggest a price based on the brand and condition, then list it in the Clova marketplace. You keep 95% of the sale price.',
    example: 'A Zara jacket worn twice.'
  },
  {
    title: 'Donate',
    icon: Heart,
    color: 'bg-pathways-donate text-cream',
    what: 'Give your wearable clothes to verified NGOs and charities.',
    bestFor: 'Good condition everyday wear, kids clothes, winter coats.',
    how: 'Select an NGO from our list based on what they accept. We generate a shipping label or arrange a local pickup.',
    example: 'Kids jeans that they outgrew in a month.'
  },
  {
    title: 'Reuse',
    icon: RefreshCw,
    color: 'bg-pathways-reuse text-forest',
    what: 'Pass clothes directly to people in your community for free.',
    bestFor: 'Basics, maternity wear, baby clothes.',
    how: 'Listed in the marketplace as "Free". Locals can request them and pick them up directly from you.',
    example: 'A bundle of plain cotton t-shirts.'
  },
  {
    title: 'Upcycle',
    icon: Scissors,
    color: 'bg-pathways-upcycle text-forest',
    what: 'Turn damaged clothes into completely new items.',
    bestFor: 'Stained or torn clothes with good fabric (like denim or silk).',
    how: 'We provide DIY guides for easy projects, or you can list it as an "Upcycle Project" for creators to claim.',
    example: 'Jeans with a ripped knee turned into a tote bag.'
  },
  {
    title: 'Recycle',
    icon: Recycle,
    color: 'bg-pathways-recycle text-forest',
    what: 'Break down unwearable textiles into raw fibers.',
    bestFor: 'Severely damaged, worn out, or unwearable scraps.',
    how: 'We map the nearest textile drop-off bins and store collection points (like H&M) to ensure they are properly recycled.',
    example: 'A thoroughly worn-out polyester shirt.'
  }
];

const HowItWorks = () => {
  return (
    <div className="bg-cream min-h-screen pt-20">
      <Helmet>
        <title>How It Works - Clova</title>
      </Helmet>

      {/* Reusing the animated steps section */}
      <HowItWorksSection />

      {/* The 5 Pathways - Stacking Cards */}
      <section className="py-32 bg-sand relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-32">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-forest/20 mb-6 bg-white/50 backdrop-blur"
            >
              <div className="w-2 h-2 rounded-full bg-leaf"></div>
              <span className="font-mono text-xs uppercase tracking-widest text-forest font-bold">Deep Dive</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-5xl md:text-7xl text-forest mb-6"
            >
              The Five Pathways
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-sans text-xl md:text-2xl text-forest/70 max-w-2xl mx-auto"
            >
              Every item is different. Here is exactly what happens when you choose one of our five circular pathways.
            </motion.p>
          </div>

          <div className="space-y-6 pb-20 relative">
            {pathwaysDetails.map((path, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="sticky bg-white rounded-[2.5rem] p-8 md:p-12 flex flex-col lg:flex-row gap-12 items-start shadow-[0_-10px_40px_rgba(0,0,0,0.05)] border border-forest/5"
                style={{ top: `calc(6rem + ${i * 1.5}rem)`, zIndex: i + 10 }}
              >
                <div className="flex-1 space-y-6">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 shadow-lg ${path.color}`}>
                    <path.icon className="w-10 h-10" />
                  </div>
                  <h3 className="font-serif text-4xl md:text-5xl text-forest">{path.title}</h3>
                  <p className="font-sans text-xl md:text-2xl text-forest/80 leading-relaxed">{path.what}</p>
                </div>
                
                <div className="flex-1 w-full space-y-6">
                  <div className="bg-sand/30 rounded-3xl p-6 border border-sand">
                    <span className="block font-mono text-sm uppercase tracking-widest text-forest/60 mb-3 font-bold">Best For</span>
                    <p className="font-sans text-lg text-forest font-medium flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-leaf shrink-0 mt-0.5" />
                      {path.bestFor}
                    </p>
                  </div>
                  
                  <div className="bg-sand/30 rounded-3xl p-6 border border-sand">
                    <span className="block font-mono text-sm uppercase tracking-widest text-forest/60 mb-3 font-bold">How Clova Helps</span>
                    <p className="font-sans text-lg text-forest font-medium">{path.how}</p>
                  </div>

                  <div className="flex items-center gap-4 text-forest/60 px-2">
                    <ArrowRight className="w-5 h-5 shrink-0 text-terracotta" />
                    <span className="font-sans text-sm italic">Example: {path.example}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-32 bg-cream relative z-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-5xl md:text-6xl text-forest mb-6">Compare Options</h2>
            <p className="font-sans text-xl text-forest/70 max-w-xl mx-auto">See how each pathway stacks up in terms of effort, earnings, and impact.</p>
          </div>
          
          <div className="overflow-x-auto rounded-[2rem] border border-forest/10 shadow-paper bg-white p-2">
            <table className="w-full text-left font-sans text-forest min-w-[800px] border-collapse">
              <thead>
                <tr className="border-b-2 border-sand">
                  <th className="p-8 font-mono text-xs uppercase tracking-widest text-forest/60 w-1/4">Pathway</th>
                  <th className="p-8 font-mono text-xs uppercase tracking-widest text-forest/60 w-1/4">Effort Level</th>
                  <th className="p-8 font-mono text-xs uppercase tracking-widest text-forest/60 w-1/4">Earnings</th>
                  <th className="p-8 font-mono text-xs uppercase tracking-widest text-forest/60 w-1/4">Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sand/50">
                {[
                  { name: 'Resell', effort: 'Medium', effortText: 'Shipping required', earn: '$$$', impact: 'High', impactText: 'Extends life' },
                  { name: 'Donate', effort: 'Low', effortText: 'Pickup available', earn: 'None', impact: 'High', impactText: 'Social + Env' },
                  { name: 'Reuse', effort: 'Low', effortText: 'Local pickup', earn: 'None', impact: 'Very High', impactText: 'Zero shipping' },
                  { name: 'Upcycle', effort: 'High', effortText: 'Requires DIY', earn: 'None', impact: 'High', impactText: 'Saves damaged items' },
                  { name: 'Recycle', effort: 'Low', effortText: 'Drop-off', earn: 'None', impact: 'Medium', impactText: 'Better than landfill' },
                ].map((row, i) => (
                  <motion.tr 
                    key={row.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group hover:bg-sand/30 transition-colors duration-300"
                  >
                    <td className="p-8">
                      <span className="font-serif text-3xl group-hover:text-leaf transition-colors">{row.name}</span>
                    </td>
                    <td className="p-8">
                      <div className="flex flex-col gap-1.5">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider w-fit
                          ${row.effort === 'Low' ? 'bg-pathways-reuse/20 text-pathways-reuse' : 
                            row.effort === 'Medium' ? 'bg-pathways-upcycle/20 text-pathways-upcycle' : 
                            'bg-terracotta/20 text-terracotta'}`}>
                          {row.effort}
                        </span>
                        <span className="text-sm text-forest/60">{row.effortText}</span>
                      </div>
                    </td>
                    <td className="p-8">
                      {row.earn === 'None' ? (
                        <span className="text-forest/40 font-medium">None</span>
                      ) : (
                        <span className="inline-flex items-center px-4 py-1.5 bg-leaf/10 text-leaf rounded-full font-bold tracking-widest text-lg border border-leaf/20 shadow-sm">
                          {row.earn}
                        </span>
                      )}
                    </td>
                    <td className="p-8">
                      <div className="flex flex-col gap-1.5">
                        <span className={`font-medium ${row.impact === 'Very High' ? 'text-leaf' : 'text-forest'}`}>
                          {row.impact}
                        </span>
                        <span className="text-sm text-forest/60">{row.impactText}</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FAQ />
      <FinalCTA />
    </div>
  );
};

export default HowItWorks;
