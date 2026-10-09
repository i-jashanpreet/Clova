import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';

const ToastContainer = () => {
  const { toasts, removeToast } = useStore();

  return (
    <div className="fixed top-24 right-6 z-50 flex flex-col gap-3 pointer-events-none w-80">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className={cn(
              "p-4 rounded-xl shadow-paper flex items-start gap-3 pointer-events-auto border",
              toast.type === 'success' ? 'bg-lime border-forest/20 text-forest' :
              toast.type === 'error' ? 'bg-terracotta border-ink/20 text-cream' :
              'bg-cream border-sand text-forest'
            )}
          >
            {toast.type === 'success' && <CheckCircle className="w-5 h-5 shrink-0 mt-0.5" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Info className="w-5 h-5 shrink-0 mt-0.5" />}
            
            <p className="font-sans text-sm font-medium flex-1">{toast.message}</p>
            
            <button onClick={() => removeToast(toast.id)} className="shrink-0 opacity-70 hover:opacity-100">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
