import Hero from '../components/home/Hero';
import Overview from '../components/home/Overview';
import { FACILITIES, TESTIMONIALS, NEWS_EVENTS } from '../constants';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <Hero />
      <Overview />

      {/* Facilities Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-slate-900 mb-6">Premium Facilities</h2>
            <p className="text-slate-600">Creating an environment where students feel safe, inspired, and motivated to learn every single day.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACILITIES.map((fac, idx) => (
              <motion.div
                key={fac.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={fac.image} 
                  alt={fac.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-display font-bold text-xl text-white mb-2">{fac.title}</h3>
                  <p className="text-slate-300 text-sm h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                    {fac.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-yellow-400/5 -skew-x-12 translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="theme-heading-xl !text-white mb-10">Why Bright School?</h2>
            <div className="space-y-8">
              {[
                { title: 'Holistic Development', desc: 'We focus on character building beyond academics.' },
                { title: 'Expert Faculty', desc: 'Experienced teachers dedicated to student progress.' },
                { title: 'Modern Labs', desc: 'Well-equipped facilities for practical learning.' },
                { title: 'Safe Environment', desc: 'Secure campus with 24/7 surveillance in Karachi.' },
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6"
                >
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-yellow-400 flex items-center justify-center text-slate-900 shadow-lg shadow-yellow-400/20">
                    <CheckCircle2 size={26} />
                  </div>
                  <div>
                    <h4 className="text-white font-display font-bold text-xl mb-1 tracking-tight">{item.title}</h4>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative mt-12 lg:mt-0">
             <div className="aspect-square bg-yellow-400 rounded-[60px] rotate-6 absolute inset-0 opacity-20" />
             <div className="relative rounded-[60px] overflow-hidden shadow-2xl border-[16px] border-white/5">
                <img 
                  src="https://picsum.photos/seed/happy-kids-learning/800/800" 
                  alt="Happy Students" 
                  className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-slate-900">Voice of Our Community</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-slate-50 p-10 rounded-4xl relative"
              >
                <Quote className="absolute top-8 right-8 text-yellow-400/20" size={60} />
                <p className="text-slate-700 text-lg italic mb-8 relative z-10 leading-relaxed">
                  "{t.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full border-2 border-yellow-400" referrerPolicy="no-referrer" />
                  <div>
                    <div className="font-bold text-slate-900">{t.name}</div>
                    <div className="text-slate-500 text-sm">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News CTA */}
      <section className="py-24 bg-yellow-400">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="font-display font-bold text-4xl text-slate-900 mb-4">Admissions for 2025 are now open!</h2>
            <p className="text-slate-800 text-lg opacity-80">
              Join the Bright community and witness your child achieve their full potential.
            </p>
          </div>
          <div className="flex gap-4">
            <Link to="/admissions" className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold shadow-2xl hover:bg-slate-800 transition-all flex items-center gap-2">
              APPLY NOW <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
