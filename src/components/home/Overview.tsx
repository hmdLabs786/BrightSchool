import { motion } from 'motion/react';
import { LayoutGrid, BookOpen, GraduationCap } from 'lucide-react';

const LEVELS = [
  {
    title: 'Primary School',
    grades: 'Grades 1-5',
    description: 'Nurturing curiosity and fundamental skills in a supportive, play-based learning environment.',
    icon: LayoutGrid,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Middle School',
    grades: 'Grades 6-8',
    description: 'Transitioning to structured analytical thinking and strong conceptual foundations.',
    icon: BookOpen,
    color: 'bg-yellow-50 text-yellow-600',
  },
  {
    title: 'Matriculation',
    grades: 'Grades 9-10',
    description: 'Rigorous preparation for board exams with a focus on science and commerce streams.',
    icon: GraduationCap,
    color: 'bg-green-50 text-green-600',
  },
];

export default function Overview() {
  return (
    <section className="py-20 md:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h4 className="text-yellow-600 font-black uppercase tracking-[0.25em] text-[10px] md:text-xs mb-4">Academic Excellence</h4>
            <h2 className="theme-heading-xl !text-3xl md:!text-5xl">
              Curriculum Built for <br className="hidden md:block" /> Future Success.
            </h2>
          </div>
          <p className="text-slate-500 text-sm md:text-base max-w-sm font-medium leading-relaxed">
            Our dual-standard approach combines local board requirements with global learning methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {LEVELS.map((level, index) => (
            <motion.div
              key={level.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="theme-card flex-col md:flex-row lg:flex-col xl:flex-row group !p-8 xl:!p-10"
            >
              <div className={`w-16 h-16 ${level.color} rounded-2xl flex items-center justify-center shrink-0 mb-6 md:mb-0 lg:mb-6 xl:mb-0 group-hover:scale-110 transition-transform shadow-lg shadow-current/10`}>
                <level.icon size={32} />
              </div>
              <div className="md:ml-6 lg:ml-0 xl:ml-8">
                <div className="text-yellow-600 text-[10px] font-black tracking-[0.3em] uppercase mb-2 opacity-60">{level.grades}</div>
                <h3 className="font-display font-black text-2xl text-slate-800 mb-3 tracking-tight">{level.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed font-semibold opacity-80">
                  {level.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
