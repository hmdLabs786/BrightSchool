import { motion } from 'motion/react';
import { FACILITIES } from '../constants';
import { ShieldCheck, Wind, Zap, Laptop } from 'lucide-react';

export default function Facilities() {
  const extraFeatures = [
    { icon: ShieldCheck, title: 'CCTV & Security', desc: 'Comprehensive surveillance system for student safety' },
    { icon: Wind, title: 'Filtered Water', desc: 'RO filtration plants for clean drinking water' },
    { icon: Zap, title: 'Power Backup', desc: 'Standby generators ensuring zero learning interruption' },
    { icon: Laptop, title: 'IT Infrastructure', desc: 'Guided internet access for digital learning' },
  ];

  return (
    <div className="pt-40 lg:pt-48 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h1 className="font-display font-bold text-5xl md:text-7xl text-slate-900 mb-6 uppercase tracking-tight">Campus & <span className="text-yellow-400">Facilities</span></h1>
          <p className="text-slate-600 max-w-2xl mx-auto">Providing a nurturing environment equipped with the tools for modern learners.</p>
        </div>

        <div className="space-y-32">
          {FACILITIES.map((fac, i) => (
            <motion.div
              key={fac.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
            >
              <div className="w-full md:w-1/2">
                <img src={fac.image} alt={fac.title} className="rounded-5xl shadow-2xl w-full aspect-video object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <h2 className="font-display font-bold text-4xl text-slate-900">{fac.title}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">{fac.description}</p>
                <ul className="grid grid-cols-2 gap-4">
                  <li className="flex items-center gap-2 text-sm text-slate-500 font-medium bg-slate-50 p-4 rounded-2xl">
                    <CheckIcon /> Professional Staff
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-500 font-medium bg-slate-50 p-4 rounded-2xl">
                    <CheckIcon /> Safe Equipment
                  </li>
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extra Security/Utility */}
        <div className="mt-40 grid md:grid-cols-4 gap-8">
           {extraFeatures.map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="p-8 bg-slate-900 rounded-3xl text-center"
             >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-yellow-400 mx-auto mb-6">
                   <item.icon size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">{item.title}</h4>
                <p className="text-slate-400 text-xs">{item.desc}</p>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
    </svg>
  );
}
