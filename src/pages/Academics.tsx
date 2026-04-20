import { motion } from 'motion/react';
import { Book, Code, Microscope, Calculator } from 'lucide-react';

export default function Academics() {
  const levels = [
    { name: 'Primary Level', grades: 'Grades 1-5', focus: 'Literacy, Numeracy, Arts & Social Skills' },
    { name: 'Middle Level', grades: 'Grades 6-8', focus: 'General Science, Advanced Math, Languages' },
    { name: 'Secondary (Matric)', grades: 'Grades 9-10', focus: 'Science & Commerce Board Preparation' },
  ];

  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <h1 className="theme-heading-xl mb-6">Academic <span className="text-yellow-400">Programs</span></h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base font-medium">Comprehensive educational pathways designed to meet the standards of the Karachi Board and beyond.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {levels.map((level, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="theme-card flex-col group !p-10 rounded-[40px]"
            >
              <div className="text-xs text-yellow-600 font-black uppercase tracking-widest mb-2 px-3 py-1 bg-yellow-50 rounded-full w-fit">{level.grades}</div>
              <h3 className="font-display font-black text-2xl text-slate-900 mb-4 tracking-tight">{level.name}</h3>
              <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium">
                Focused on {level.focus}. Ensuring students grasp core concepts through interactive teaching methods and regular assessments.
              </p>
              <div className="mt-auto w-full h-1 bg-slate-50 rounded-full overflow-hidden">
                 <div className="h-full bg-yellow-400 w-1/2 group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[60px] p-8 md:p-16 lg:p-20 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
             <h4 className="text-yellow-400 font-black uppercase tracking-[0.3em] text-[10px] mb-4">Methodology</h4>
             <h2 className="font-display font-black text-3xl md:text-5xl text-white mb-10 tracking-tight">Our Teaching Approach</h2>
             <div className="space-y-10">
                {[
                  { icon: Calculator, title: 'Concept Based Learning', desc: 'Prioritizing understanding over rote memorization. We build thinkers.' },
                  { icon: Code, title: 'STEM Integration', desc: 'Introducing basic coding and robotics at primary levels for a digital future.' },
                  { icon: Microscope, title: 'Practical Focus', desc: 'Regular sessions in our state-of-the-art Science and Computer laboratories.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 items-start group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-yellow-400 shrink-0 group-hover:bg-yellow-400 group-hover:text-slate-900 transition-all">
                       <item.icon size={26} />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-xl text-white mb-2 tracking-tight">{item.title}</h4>
                      <p className="text-slate-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-yellow-400 rounded-[50px] rotate-6 scale-95 opacity-20 blur-xl" />
            <img src="https://picsum.photos/seed/chemistry-lab-students/800/800" alt="Teaching" className="rounded-[50px] shadow-2xl relative z-10 w-full h-auto object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </div>
  );
}
