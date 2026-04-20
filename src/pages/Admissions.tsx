import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, UserPlus, CheckCircle, FileText, X, Check } from 'lucide-react';

export default function Admissions() {
  const [showThankYou, setShowThankYou] = useState(false);
  const steps = [
    { icon: ClipboardList, title: 'Inquiry', desc: 'Visit our campus or call us for initial information and admission prospectus.' },
    { icon: UserPlus, title: 'Registration', desc: 'Submit the registration form along with required documents and registration fee.' },
    { icon: FileText, title: 'Test & Interview', desc: 'Candidates undergo an assessment test followed by an interview with parents.' },
    { icon: CheckCircle, title: 'Admission', desc: 'Successful candidates receive the offer. Complete fees to secure the seat.' },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="pt-40 lg:pt-48 pb-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <h1 className="theme-heading-xl mb-6 truncate md:whitespace-normal">Join Our <span className="text-yellow-400">Community</span></h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base">Start your child's journey towards excellence. Our admission process is transparent and straightforward.</p>
        </div>

        {/* Process */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 md:mb-32">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center group p-6 rounded-3xl hover:bg-slate-50 transition-colors"
            >
              <div className="w-16 h-16 bg-slate-900 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-400 group-hover:text-slate-900 transition-all duration-300 group-hover:rotate-6">
                 <step.icon size={28} />
              </div>
              <h3 className="font-display font-bold text-xl mb-3 text-slate-900 tracking-tight">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-start">
          <div className="bg-slate-900 text-white rounded-[40px] p-8 md:p-16 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400 opacity-10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
             <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 border-b border-white/10 pb-6">Requirements</h2>
             <ul className="space-y-6">
                {[
                  'Copy of Child\'s Birth Certificate (NADRA)',
                  'Copy of Parents\' CNIC',
                  '4 Recent Passport size Photographs',
                  'Previous School Leaving Certificate (SLC)',
                  'Report Card from previous school (if applicable)',
                ].map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex gap-4 items-start"
                  >
                     <div className="w-6 h-6 bg-yellow-400/20 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="text-yellow-400" size={14} strokeWidth={3} />
                     </div>
                     <span className="text-slate-300 text-sm md:text-base leading-relaxed">{item}</span>
                  </motion.li>
                ))}
             </ul>
             
             <div className="mt-12 bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                <h4 className="font-display font-bold text-yellow-400 mb-2 uppercase tracking-widest text-xs">Note on Fees</h4>
                <p className="text-sm text-slate-400 leading-relaxed font-medium italic">"Fee structure varies by grade level. Please contact the accounts office for a detailed fee schedule for the current academic year."</p>
             </div>
          </div>

          <div className="relative">
             <h2 className="font-display font-bold text-3xl text-slate-900 mb-8 tracking-tight">Student Inquiry Form</h2>
             <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Child's Full Name</label>
                      <input required type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="e.g. Abdullah Khan" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Grade Applying For</label>
                      <select className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium">
                         <option>KG / Pre-Primary</option>
                         <option>Primary (1-5)</option>
                         <option>Middle (6-8)</option>
                         <option>Matric (9-10)</option>
                      </select>
                   </div>
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Parent Email Address</label>
                    <input required type="email" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="parent@example.com" />
                </div>
                <div className="space-y-2">
                    <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">WhatsApp/Mobile Number</label>
                    <input required type="tel" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="+92 3XX XXXXXXX" />
                </div>
                <button type="submit" className="theme-btn-primary w-full shadow-yellow-200 uppercase tracking-widest text-sm">SUBMIT ENROLLMENT INQUIRY</button>
             </form>
          </div>
        </div>
      </div>

      {/* Thank You Popup */}
      <AnimatePresence>
        {showThankYou && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[40px] p-8 md:p-12 max-w-sm w-full text-center relative shadow-2xl shadow-slate-900/40"
            >
              <button 
                onClick={() => setShowThankYou(false)}
                className="absolute top-6 right-6 p-2 rounded-2xl bg-slate-50 text-slate-400 hover:text-slate-900 transition-all"
              >
                <X size={20} />
              </button>
              
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-3xl flex items-center justify-center mx-auto mb-8 animate-bounce">
                <CheckCircle size={40} />
              </div>
              
              <h3 className="font-display font-black text-3xl text-slate-900 mb-4 tracking-tighter leading-tight">Thank You for Coming to Us!</h3>
              <p className="text-slate-500 leading-relaxed font-medium">We have received your enrollment inquiry. Our administration will reply soon via email or phone.</p>
              
              <button
                onClick={() => setShowThankYou(false)}
                className="mt-10 w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/20"
              >
                Back to Website
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
