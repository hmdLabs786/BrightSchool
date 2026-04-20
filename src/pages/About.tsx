import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 sm:pt-40 lg:pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="text-center mb-16 md:mb-20"
        >
          <h1 className="theme-heading-xl mb-6">Our Journey & <span className="text-yellow-400">Values</span></h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-base md:text-lg leading-relaxed font-medium">
            Since 1995, Bright School has been a beacon of knowledge in Karachi, nurturing thousands of successful professionals and responsible citizens.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 md:mb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="rounded-[40px] overflow-hidden shadow-2xl border-8 border-white"
          >
            <img src="https://picsum.photos/seed/modern-campus-building/1000/1000" alt="School Campus" className="w-full h-auto aspect-square object-cover" referrerPolicy="no-referrer" />
          </motion.div>
          <div className="space-y-6 md:space-y-8">
            <div className="bg-slate-50 p-8 md:p-10 rounded-[32px] border-l-8 border-yellow-400 shadow-sm">
              <h3 className="font-display font-black text-2xl text-slate-900 mb-4 tracking-tight">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed font-medium">To be a pioneer in affordable quality education, producing leaders who excel in academics and possess strong moral values. We aim to transform lives through education.</p>
            </div>
            <div className="bg-slate-900 p-8 md:p-10 rounded-[32px] border-l-8 border-yellow-400 text-white shadow-xl shadow-slate-900/10">
              <h3 className="font-display font-black text-2xl text-yellow-400 mb-4 tracking-tight">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed font-medium">Empowering students through a holistic approach, balanced curriculum, and modern facilities to compete globally while staying rooted in our cultural values.</p>
            </div>
          </div>
        </div>

        {/* Principal Message */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-yellow-400 rounded-[50px] p-8 md:p-16 lg:p-20 text-slate-900 flex flex-col md:flex-row gap-12 items-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-[40px] overflow-hidden border-8 border-white shrink-0 shadow-2xl relative z-10">
             <img src="https://picsum.photos/seed/principal-portrait-woman/600/600" alt="Principal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10">
            <h2 className="font-display font-black text-3xl md:text-4xl mb-6 text-slate-900 tracking-tight">Principal's Message</h2>
            <p className="text-slate-800 text-lg md:text-xl italic font-bold leading-relaxed mb-8 opacity-90">
              "At Bright School, we don't just teach subjects; we inspire minds. Our goal is to provide every student with the tools they need to navigate the complexities of the modern world with confidence and integrity."
            </p>
            <div>
               <div className="font-black text-2xl uppercase tracking-widest">Mrs. Farhat Sultana</div>
               <div className="text-slate-900/60 font-black uppercase tracking-widest text-xs mt-1">Founding Principal, Bright School Karachi</div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
