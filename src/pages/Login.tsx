import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store';
import { Jacket, Dress, Scarf } from '../components/illustrations/Garments';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const { login, addToast } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill in all fields');
      return;
    }
    
    // Mock login
    login(email, isLogin ? 'User' : name);
    addToast(isLogin ? 'Successfully logged in!' : 'Account created successfully!');
    
    const from = location.state?.from?.pathname || '/my-clothes';
    navigate(from, { replace: true });
  };

  const handleDemoLogin = () => {
    login('aarav@clova.demo', 'Aarav Sharma');
    addToast('Logged in as demo user');
    const from = location.state?.from?.pathname || '/my-clothes';
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-cream flex">
      <Helmet>
        <title>{isLogin ? 'Log in' : 'Sign up'} - Clova</title>
      </Helmet>

      <div className="flex-1 flex flex-col justify-center px-6 lg:px-20 max-w-xl mx-auto z-10">
        
        <div className="mb-8">
          <div className="flex gap-6 mb-8 border-b border-sand">
            <button 
              className={`pb-3 font-serif text-2xl transition-colors relative ${isLogin ? 'text-forest' : 'text-forest/40'}`}
              onClick={() => { setIsLogin(true); setError(''); }}
            >
              Log in
              {isLogin && <motion.div layoutId="auth-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-leaf" />}
            </button>
            <button 
              className={`pb-3 font-serif text-2xl transition-colors relative ${!isLogin ? 'text-forest' : 'text-forest/40'}`}
              onClick={() => { setIsLogin(false); setError(''); }}
            >
              Sign up
              {!isLogin && <motion.div layoutId="auth-tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-leaf" />}
            </button>
          </div>
          <p className="font-sans text-forest/70">
            {isLogin ? "Welcome back. Ready to give your clothes a new life?" : "Join the circular fashion movement."}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-5">
          <AnimatePresence>
            {!isLogin && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest"
                  placeholder="Aarav Sharma"
                />
              </motion.div>
            )}
          </AnimatePresence>
          
          <div>
            <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Email address</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest"
              placeholder="you@example.com"
            />
          </div>
          
          <div>
            <label className="block font-mono text-xs uppercase text-forest/70 mb-2">Password</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-white border border-sand rounded-xl px-4 py-3 focus:outline-none focus:border-leaf font-sans text-forest"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono uppercase text-forest/50 hover:text-forest"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {error && <p className="text-terracotta text-sm font-sans">{error}</p>}

          <button 
            type="submit" 
            className="w-full bg-forest text-cream py-4 rounded-xl font-sans font-medium hover:bg-leaf transition-colors mt-4"
          >
            {isLogin ? 'Log in' : 'Create account'}
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-sand text-center">
          <p className="font-sans text-sm text-forest/60 mb-4">Just looking around?</p>
          <button 
            onClick={handleDemoLogin}
            className="w-full border-2 border-forest/20 text-forest py-4 rounded-xl font-sans font-medium hover:border-forest transition-colors"
          >
            Continue as demo user
          </button>
        </div>

      </div>

      {/* Decorative right side */}
      <div className="hidden lg:flex flex-1 bg-leaf/10 relative overflow-hidden m-6 rounded-4xl stitched-border items-center justify-center">
        {/* Animated Thread */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path 
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            d="M -10 50 Q 25 10, 50 50 T 110 50" 
            fill="none" 
            stroke="#E2704A" 
            strokeWidth="0.5"
            strokeDasharray="1 1"
          />
        </svg>

        {/* Floating Garments */}
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 -rotate-12">
          <Jacket fill="#16382B" className="w-32 h-40 opacity-20" />
        </motion.div>
        
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-1/4 right-1/4 rotate-12">
          <Dress fill="#F2B632" className="w-24 h-32 opacity-20" />
        </motion.div>

        {/* Testimonial */}
        <div className="bg-cream p-8 rounded-3xl max-w-sm shadow-paper transform rotate-2 relative z-10 border border-sand">
          <p className="font-serif text-2xl text-forest mb-6">"I uploaded 5 items in under 10 minutes. Three are going to charity, two are listed to sell. Simple."</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-pathways-reuse rounded-full"></div>
            <div>
              <p className="font-sans font-bold text-forest">Ayesha K.</p>
              <p className="font-mono text-xs uppercase text-forest/60">Joined last month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
