import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-cream px-6 text-center">
      <Helmet>
        <title>Page Not Found - Clova</title>
      </Helmet>

      <div className="relative w-64 h-64 mb-12 flex items-center justify-center">
        {/* Tangled Thread SVG */}
        <motion.svg 
          viewBox="0 0 100 100" 
          className="w-full h-full text-terracotta overflow-visible"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        >
          <path 
            d="M10,50 Q20,20 50,20 T90,50 T70,80 T30,80 T10,50 Q40,30 60,60 T40,90 Q20,70 50,50 Q70,30 80,60 T50,80 Q20,60 40,30 T80,40" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>
        <h1 className="absolute font-serif text-8xl text-forest font-bold opacity-20 select-none pointer-events-none">404</h1>
      </div>

      <h2 className="font-serif text-4xl md:text-5xl text-forest mb-4">Looks like we got a little tangled.</h2>
      <p className="font-sans text-forest/70 text-lg mb-8 max-w-md">
        The page you're looking for has either been moved or doesn't exist anymore. Let's get you back on track.
      </p>

      <Link 
        to="/"
        className="bg-forest text-cream font-sans font-medium px-8 py-4 rounded-full inline-flex items-center gap-3 hover:bg-leaf transition-colors shadow-paper hover:-translate-y-1 transform duration-300"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
