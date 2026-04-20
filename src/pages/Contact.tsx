import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, X, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [showThankYou, setShowThankYou] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setShowThankYou(true);
  };

  return (
    <div className="pt-40 lg:pt-48 pb-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 md:mb-20">
          <h1 className="theme-heading-xl mb-6">Get in <span className="text-yellow-400">Touch</span></h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">Have questions? We're here to help. Reach out to our admissions office or visit our campus for a guided tour.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16 items-start">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div className="theme-card flex-col border-none bg-slate-50 shadow-none !p-10 rounded-[40px]">
              <h2 className="font-display font-black text-2xl text-slate-900 mb-8 tracking-tight">Campus Info</h2>
              <ul className="space-y-8">
                {[
                  { icon: MapPin, title: 'Location', value: 'Sector 11-A, North Karachi, Karachi' },
                  { icon: Phone, title: 'Phone', value: '+92 21 1234 5678' },
                  { icon: Mail, title: 'Email', value: 'info@brightschoolkhi.edu.pk' },
                  { icon: Clock, title: 'Office Hours', value: 'Mon - Fri, 8:00 AM - 2:00 PM' },
                ].map((item, i) => (
                  <li key={i} className="flex gap-5 items-start">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm text-yellow-500">
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">{item.title}</h4>
                      <p className="text-slate-900 font-bold leading-snug">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="h-64 rounded-[40px] overflow-hidden bg-slate-200 relative group grayscale hover:grayscale-0 transition-all duration-700">
               <div className="absolute inset-0 flex items-center justify-center bg-slate-900/10 z-10">
                  <div className="px-6 py-3 bg-white rounded-2xl shadow-xl font-bold text-sm tracking-tight group-hover:scale-110 transition-transform">Interactive Map Coming Soon</div>
               </div>
               <img src="https://picsum.photos/seed/school-front-entry/800/600" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100">
              <h2 className="font-display font-black text-3xl text-slate-900 mb-8 tracking-tight">Send a Message</h2>
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Full Name</label>
                  <input required type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="Your name" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Email Address</label>
                  <input required type="email" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="name@example.com" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Subject</label>
                  <input required type="text" className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium" placeholder="How can we help?" />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-1">Message</label>
                  <textarea required rows={5} className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-yellow-400/20 focus:border-yellow-400 transition-all text-slate-900 font-medium resize-none" placeholder="Your message here..."></textarea>
                </div>
                <div className="md:col-span-2">
                  <button type="submit" className="theme-btn-primary w-full md:w-auto flex items-center justify-center gap-3">
                    SEND MESSAGE <Send size={18} />
                  </button>
                </div>
              </form>
            </div>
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
              
              <h3 className="font-display font-black text-3xl text-slate-900 mb-4 tracking-tighter leading-tight">Message Sent!</h3>
              <p className="text-slate-500 leading-relaxed font-medium">Thank you for contacting us. We will get back to you as soon as possible.</p>
              
              <button
                onClick={() => setShowThankYou(false)}
                className="mt-10 w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-900/20"
              >
                Close Message
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
