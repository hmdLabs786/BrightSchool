import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-32 sm:pt-40 lg:pt-48 pb-20 overflow-hidden bg-slate-50">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-yellow-400 -skew-x-12 translate-x-1/4 z-0 hidden lg:block" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 md:w-96 md:h-96 bg-yellow-400/20 blur-3xl rounded-full z-0" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10 w-full">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col gap-6 md:gap-10"
        >
          <div className="inline-flex items-center gap-3 bg-white px-5 py-2.5 rounded-full shadow-sm w-fit border border-slate-100">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Admissions Open 2025-26</span>
          </div>

          <h1 className="theme-heading-xl !text-4xl md:!text-6xl xl:!text-7xl leading-[1.05]">
            Empowering <br className="hidden sm:block" />
            <span className="text-yellow-500 relative inline-block">
              Bright Minds
              <svg className="absolute -bottom-1 left-0 w-full h-2 text-yellow-100 -z-10" viewBox="0 0 300 10" preserveAspectRatio="none">
                <path d="M0 5C50 0 100 10 150 5C200 0 250 10 300 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span> <br className="hidden sm:block" />
            in Karachi
          </h1>

          <p className="text-slate-500 text-base md:text-lg lg:text-xl font-medium leading-relaxed max-w-xl">
            Providing high-quality education from Primary to Matric level. 
            Join Karachi's legacy of academic excellence and holistic development.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 mt-4">
            <NavLink to="/admissions" className="theme-btn-primary flex items-center justify-center gap-3 text-sm md:text-base">
              Apply For Admission <ArrowRight size={20} />
            </NavLink>
            <NavLink to="/contact" className="theme-btn-secondary flex items-center justify-center text-sm md:text-base">
              Visit Campus
            </NavLink>
          </div>

          <div className="flex flex-wrap items-center gap-8 md:gap-12 mt-8 md:mt-12 pt-8 md:pt-12 border-t border-slate-200">
             {[
               { val: '25+', label: 'Years of Excellence' },
               { val: '100%', label: 'Board Result' },
               { val: '5k+', label: 'Successful Alumni' },
             ].map((stat, i) => (
               <div key={i} className="flex flex-col border-l-4 border-yellow-400 pl-4">
                  <span className="text-2xl md:text-3xl font-black text-slate-900 tracking-tighter">{stat.val}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</span>
               </div>
             ))}
          </div>
        </motion.div>

        {/* Right Content - Visuals */}
        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, delay: 0.2 }}
           className="relative mt-12 lg:mt-0"
        >
          <div className="relative z-10 rounded-[60px] overflow-hidden shadow-2xl border-[12px] border-white max-w-lg mx-auto lg:ml-auto">
             <img 
               src="https://picsum.photos/seed/school-life-students/800/1000" 
               alt="Bright School Students" 
               className="w-full h-auto aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
               referrerPolicy="no-referrer"
             />
          </div>

          {/* Principal's Floating Note */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-10 -left-6 md:-left-12 z-20 bg-white/80 backdrop-blur-md p-6 md:p-8 rounded-[32px] shadow-2xl shadow-slate-900/10 border border-white max-w-[260px] md:max-w-xs"
          >
             <p className="text-slate-600 text-sm md:text-base font-medium italic leading-relaxed">
               "Our mission is to nurture children into confident, ethical, and capable leaders."
             </p>
             <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-slate-900 font-bold shadow-lg">M</div>
                <div>
                   <p className="text-xs font-black text-slate-900 uppercase tracking-widest">Mrs. Madani</p>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Principal</p>
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
