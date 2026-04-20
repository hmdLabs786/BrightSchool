import { School, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS } from '../../constants';

export default function Footer() {
  return (
    <footer className="bg-slate-900 px-6 md:px-12 py-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        {/* Branding */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
             <div className="w-11 h-11 bg-white rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-slate-900 font-extrabold text-2xl tracking-tighter">B</span>
             </div>
             <div className="flex flex-col">
                <span className="font-display font-black text-xl text-white leading-none tracking-tighter">
                   BRIGHT<span className="text-yellow-400">SCHOOL</span>
                </span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-1">
                   Karachi Campus
                </span>
             </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs font-medium">
            Shaping the leaders of tomorrow with excellence, integrity, and innovation since 1995. One of Karachi's most trusted educational institutions.
          </p>
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:bg-white/10 transition-all shadow-sm">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-8">Navigation</h4>
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <NavLink to={item.href} className="text-slate-400 hover:text-yellow-400 transition-colors text-sm font-bold uppercase tracking-widest">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-display font-bold text-white text-sm uppercase tracking-[0.2em] mb-8">Resources</h4>
          <ul className="flex flex-col gap-4">
            {['Admission Policy', 'Fee Structure', 'Academic Calendar', 'Parent Portal', 'Career'].map((item) => (
              <li key={item}>
                <a href="#" className="text-slate-400 hover:text-yellow-400 transition-colors text-sm font-bold uppercase tracking-widest">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="rounded-[40px] bg-white/5 border border-white/5 p-8 backdrop-blur-sm">
          <h4 className="font-display font-bold text-yellow-400 text-sm uppercase tracking-[0.2em] mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-6">
            <li className="flex gap-4 items-start">
              <MapPin className="text-yellow-400 shrink-0" size={18} />
              <span className="text-slate-300 text-sm font-medium leading-relaxed">Sector 11-A, North Karachi, Karachi, Pakistan</span>
            </li>
            <li className="flex gap-4 items-center">
              <Phone className="text-yellow-400 shrink-0" size={16} />
              <span className="text-slate-300 text-sm font-bold">+92 21 1234 5678</span>
            </li>
            <li className="flex gap-4 items-center">
              <Mail className="text-yellow-400 shrink-0" size={16} />
              <span className="text-slate-300 text-sm font-bold truncate">info@brightschoolkhi.edu.pk</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} Bright School Karachi • Excellence in Education
        </p>
        <div className="flex gap-8">
           <a href="#" className="text-slate-500 hover:text-slate-300 text-[10px] font-bold uppercase tracking-widest">Privacy</a>
           <a href="#" className="text-slate-500 hover:text-slate-300 text-[10px] font-bold uppercase tracking-widest">Terms</a>
        </div>
      </div>
    </footer>
  );
}
