import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Megaphone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdmissionPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = sessionStorage.getItem('hasSeenPopup');
      if (!hasSeenPopup) {
        setIsVisible(true);
      }
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsVisible(false);
    sessionStorage.setItem('hasSeenPopup', 'true');
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-10 right-10 z-[100] px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="bg-white rounded-3xl shadow-2xl border-4 border-yellow-400 p-8 w-80 relative"
          >
            {/* Close Button */}
            <button
              onClick={closePopup}
              className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 text-white rounded-full flex items-center justify-center text-xs font-bold ring-4 ring-white"
            >
              ×
            </button>

            {/* Content */}
            <div className="flex items-center gap-4">
              <div className="text-4xl">📢</div>
              <div>
                <h4 className="text-lg font-black text-slate-900 leading-tight">ADMISSIONS OPEN</h4>
                <p className="text-sm font-semibold text-yellow-600">Limited Seats: 2025</p>
                <Link
                  to="/admissions"
                  onClick={closePopup}
                  className="text-[10px] text-slate-400 mt-2 leading-tight uppercase font-bold tracking-widest hover:text-yellow-500 transition-colors block"
                >
                  Register Now • Karachi Campus
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
