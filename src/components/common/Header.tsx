import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Phone, Mail, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_ITEMS } from '../../constants';
import { cn } from '../../lib/utils';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close and lock scroll logic
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="hidden lg:block bg-slate-900 py-2.5 px-8 relative z-[1001]">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] uppercase font-bold tracking-[0.2em] text-slate-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer">
              <Phone size={12} className="text-yellow-400" /> +92 21 1234 5678
            </span>
            <span className="flex items-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer text-slate-400 lowercase">
              <Mail size={12} className="text-yellow-400" /> info@brightschool.edu
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white">Admission Open 2025-26</span>
          </div>
        </div>
      </div>

      <header
        className={cn(
          'fixed w-full left-0 right-0 z-[1000] transition-all duration-500 ease-in-out',
          isScrolled 
            ? 'top-0 bg-white/95 backdrop-blur-xl py-3 shadow-2xl border-b border-slate-100' 
            : 'top-0 lg:top-10 bg-white lg:bg-transparent py-5 lg:py-8'
        )}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-10 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-4 group shrink-0 relative z-[1002]">
            <div className="relative">
              <div className="w-10 h-10 lg:w-14 lg:h-14 bg-slate-900 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:bg-yellow-400 group-hover:-rotate-6 shadow-xl">
                <span className="text-white font-display font-black text-2xl lg:text-3xl transition-colors group-hover:text-slate-900">B</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-5 lg:h-5 bg-yellow-400 rounded-full border-2 lg:border-4 border-white shadow-sm" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-lg lg:text-2xl text-slate-900 leading-none tracking-tight">
                BRIGHT<span className="text-yellow-500">SCHOOL</span>
              </span>
              <span className="text-[8px] lg:text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase mt-1 lg:mt-2 opacity-80">
                Karachi Campus
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    'px-4 xl:px-5 py-3 text-[13px] font-black uppercase tracking-[0.15em] transition-all rounded-2xl relative group overflow-hidden',
                    isActive 
                      ? 'text-slate-900 bg-yellow-400/10' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  )
                }
              >
                {item.label}
                <motion.span 
                  className="absolute bottom-0 left-0 w-full h-[3px] bg-yellow-400"
                  initial={false}
                  animate={{ scaleX: pathname === item.href ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              </NavLink>
            ))}
            <div className="ml-6 flex items-center gap-6 border-l border-slate-200 pl-6">
               <Link
                  to="/admissions"
                  className="bg-slate-900 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-yellow-400 hover:text-slate-900 transition-all shadow-xl active:scale-95"
                >
                  Enroll Now
                </Link>
            </div>
          </nav>

          <div className="flex lg:hidden items-center gap-3 relative z-[1002]">
             <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-11 h-11 flex items-center justify-center bg-slate-900 rounded-xl text-white shadow-lg active:scale-90 transition-all z-[1001]"
             >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
             </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation - Moved outside <header> for absolute control */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[1100] bg-slate-900/80 backdrop-blur-xl lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed inset-0 z-[1101] flex flex-col p-4 md:p-6 lg:hidden pointer-events-none"
            >
              <div className="bg-white rounded-[40px] shadow-2xl flex-grow flex flex-col overflow-hidden pointer-events-auto">
                <div className="p-8 pb-4 flex justify-between items-center border-b border-slate-50">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-black text-sm">B</div>
                      <div className="font-display font-black text-lg text-slate-900 tracking-tighter">BRIGHT SCHOOL</div>
                   </div>
                   <button 
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 flex items-center justify-center bg-slate-50 rounded-full text-slate-400 active:scale-90 transition-transform"
                   >
                     <X size={20} />
                   </button>
                </div>
                
                <div className="flex-grow overflow-y-auto p-6 space-y-2">
                   {NAV_ITEMS.map((item, i) => (
                     <motion.div
                       key={item.href}
                       initial={{ opacity: 0, x: -20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: i * 0.05 }}
                     >
                       <NavLink
                         to={item.href}
                         onClick={() => setIsOpen(false)}
                         className={({ isActive }) =>
                           cn(
                             'flex items-center justify-between p-5 rounded-[22px] text-lg font-black uppercase tracking-widest transition-all',
                             isActive 
                               ? 'bg-yellow-400 text-slate-900 shadow-xl shadow-yellow-400/20' 
                               : 'text-slate-500 hover:bg-slate-50'
                           )
                         }
                       >
                         {({ isActive }) => (
                           <>
                             {item.label}
                             <ArrowRight size={20} className={cn("transition-transform", isActive ? "translate-x-0" : "-translate-x-2 opacity-0")} />
                           </>
                         )}
                       </NavLink>
                     </motion.div>
                   ))}
                </div>

                <div className="p-8 bg-slate-50 space-y-6">
                   <Link
                     to="/admissions"
                     onClick={() => setIsOpen(false)}
                     className="w-full bg-slate-900 text-white py-5 rounded-[22px] flex items-center justify-center gap-3 font-black uppercase tracking-widest text-sm shadow-xl active:scale-95"
                   >
                     Enroll Now <ArrowRight size={20} />
                   </Link>
                   
                   <div className="grid grid-cols-2 gap-4">
                      <a href="tel:+922112345678" className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors">
                        <Phone size={18} className="text-yellow-500" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Call</span>
                      </a>
                      <a href="mailto:info@brightschool.edu" className="bg-white border border-slate-200 p-4 rounded-2xl flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors">
                        <Mail size={18} className="text-yellow-500" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email</span>
                      </a>
                   </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
