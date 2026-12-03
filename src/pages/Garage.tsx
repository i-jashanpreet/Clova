import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brush,
  CheckCircle2,
  Palette,
  Scissors,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useStore } from '../store';
import { cn } from '../lib/utils';

const upcomingCapabilities = [
  {
    step: '01',
    icon: Scissors,
    title: 'Customise & Restyle',
    desc: 'Crop, tailor, dye, distress, or mend garments sitting untouched in your wardrobe so they fit your style today.',
  },
  {
    step: '02',
    icon: Palette,
    title: 'Hand-Painted & Textile Art',
    desc: 'Send jackets, jeans, hoodies, or shirts to vetted independent artists for bespoke painting, embroidery, or block prints.',
  },
  {
    step: '03',
    icon: Sparkles,
    title: 'One-of-a-Kind Pieces',
    desc: 'Turn stained, plain, or outgrown clothes into signature wearable art—keeping garments circular and out of landfills.',
  },
];

const conceptStyles = [
  {
    title: 'Hand-Painted Denim',
    artistType: 'Illustrators & Muralists',
    idea: 'Cover back panels or sleeves of old denim jackets with weatherproof fabric art.',
    badge: 'Concept Preview',
    accent: 'bg-pathways-upcycle/20 border-pathways-upcycle/40 text-forest',
    iconBg: 'bg-pathways-upcycle text-forest',
    icon: Brush,
  },
  {
    title: 'Botanical Embroidery',
    artistType: 'Textile & Stitch Artists',
    idea: 'Cover small stains, tears, or plain collars with custom floral and abstract threadwork.',
    badge: 'Concept Preview',
    accent: 'bg-leaf/10 border-leaf/25 text-forest',
    iconBg: 'bg-leaf text-cream',
    icon: Sparkles,
  },
  {
    title: 'Patchwork & Sashiko',
    artistType: 'Upcycle Tailors',
    idea: 'Reinforce worn knees, elbows, and hems with contrasting scrap fabrics and visible mending.',
    badge: 'Concept Preview',
    accent: 'bg-terracotta/10 border-terracotta/30 text-forest',
    iconBg: 'bg-terracotta text-cream',
    icon: Scissors,
  },
];

const Garage = () => {
  const { addToast } = useStore();
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState<'customer' | 'artist'>('customer');
  const [joined, setJoined] = useState(false);

  const handleJoinWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    addToast("You're on the Garage early-access list!", 'success');
    setEmail('');
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-cream">
      <Helmet>
        <title>Garage (Coming Soon) - Clova</title>
        <meta
          name="description"
          content="Clova Garage is coming soon: upcycle, customise, and collaborate with artists to turn your clothes into unique pieces."
        />
      </Helmet>

      {/* Hero / Coming Soon Concept */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-forest text-cream rounded-4xl p-8 md:p-14 relative overflow-hidden shadow-paper stitched-border"
        >
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-pathways-upcycle/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-leaf/30 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 bg-pathways-upcycle text-forest px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-forest animate-pulse" />
              Coming Soon • Clova Garage
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-6">
              Customise your clothes.{' '}
              <span className="italic text-lime">Collaborate with artists.</span>
            </h1>

            <p className="font-sans text-lg md:text-xl text-cream/80 leading-relaxed mb-10 max-w-2xl">
              We're building <strong className="text-cream font-medium">Garage</strong>—an upcycling studio where you can customise garments from your closet or send them to independent artists to paint, stitch, patch, and transform into something completely new and unique.
            </p>

            {/* Waitlist Box */}
            <div className="bg-cream/10 backdrop-blur-sm border border-cream/20 rounded-3xl p-6 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-lime flex items-center gap-2">
                  <Wrench className="w-3.5 h-3.5" />
                  Early Access Waitlist
                </span>
                <div className="flex bg-forest/60 p-1 rounded-full border border-cream/15">
                  <button
                    type="button"
                    onClick={() => setInterest('customer')}
                    className={cn(
                      'px-3 py-1 rounded-full font-sans text-xs font-medium transition-colors',
                      interest === 'customer' ? 'bg-cream text-forest' : 'text-cream/75 hover:text-cream'
                    )}
                  >
                    Customise Clothes
                  </button>
                  <button
                    type="button"
                    onClick={() => setInterest('artist')}
                    className={cn(
                      'px-3 py-1 rounded-full font-sans text-xs font-medium transition-colors',
                      interest === 'artist' ? 'bg-cream text-forest' : 'text-cream/75 hover:text-cream'
                    )}
                  >
                    Join as Artist
                  </button>
                </div>
              </div>

              {joined ? (
                <div className="flex items-center gap-3 py-3 px-4 rounded-2xl bg-lime/20 border border-lime/40 text-cream font-sans text-sm">
                  <CheckCircle2 className="w-5 h-5 text-lime shrink-0" />
                  <span>
                    Thanks! We've saved your spot as{' '}
                    <strong>{interest === 'artist' ? 'an upcycle artist' : 'an early member'}</strong> and will notify you when Garage launches.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleJoinWaitlist} className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      interest === 'artist'
                        ? 'Artist email for portfolio invites'
                        : 'Enter your email for launch updates'
                    }
                    className="flex-1 bg-cream text-forest placeholder:text-forest/50 rounded-full px-5 py-3.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-lime"
                  />
                  <button
                    type="submit"
                    className="bg-lime text-forest font-sans font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-white transition-colors inline-flex items-center justify-center gap-2 shrink-0"
                  >
                    Notify me
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* How the idea works */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-leaf mb-3 flex items-center gap-3">
            <span>The Idea</span>
            <div className="h-px w-10 bg-leaf/30" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-forest">
            How Garage will work.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingCapabilities.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-3xl p-8 border border-sand shadow-paper flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-pathways-upcycle/20 text-forest flex items-center justify-center">
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-forest/40">
                  {item.step}
                </span>
              </div>
              <h3 className="font-serif text-2xl text-forest mb-3">{item.title}</h3>
              <p className="font-sans text-forest/75 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Concept Style Previews */}
      <section className="max-w-6xl mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl text-forest mb-2">
              Studio styles in the works
            </h2>
            <p className="font-sans text-forest/70">
              A peek at the custom artwork and upcycling services planned for launch.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-forest/50 bg-sand/70 px-3 py-1.5 rounded-full self-start md:self-auto">
            In Development
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {conceptStyles.map((style) => (
            <div
              key={style.title}
              className={cn(
                'rounded-3xl p-7 border flex flex-col justify-between transition-transform hover:-translate-y-1',
                style.accent
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <div className={cn('w-11 h-11 rounded-2xl flex items-center justify-center', style.iconBg)}>
                    <style.icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 text-forest border border-forest/10">
                    {style.badge}
                  </span>
                </div>
                <h3 className="font-serif text-2xl mb-1">{style.title}</h3>
                <p className="font-mono text-xs uppercase tracking-wider text-forest/60 mb-4">
                  By {style.artistType}
                </p>
                <p className="font-sans text-forest/80 leading-relaxed">{style.idea}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Current Upcycle Pathway Link */}
      <section className="max-w-4xl mx-auto px-6">
        <div className="bg-sand/60 border border-sand rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-forest mb-2">
              Want to upcycle clothes today?
            </h3>
            <p className="font-sans text-forest/75">
              Upload your item now and select the <strong>Upcycle</strong> pathway to list it for creators or explore DIY ideas.
            </p>
          </div>
          <Link
            to="/add-clothes"
            className="bg-forest text-cream font-sans font-medium px-6 py-3.5 rounded-full hover:bg-leaf transition-colors inline-flex items-center gap-2 shrink-0"
          >
            Add your clothes
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Garage;
