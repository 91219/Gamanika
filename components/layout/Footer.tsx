
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../App';
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { NewsCategory } from '../../types';

const Footer: React.FC = () => {
  const { settings } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 mt-10">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About Section */}
        <div>
          <h3 className="text-white text-xl font-bold mb-4">GAMANIKA</h3>
          <p className="text-sm leading-relaxed mb-6">
            {settings.footerAbout}
          </p>
          <div className="flex gap-4">
            <a href={settings.socialLinks.facebook} className="bg-slate-800 p-2 rounded-full hover:bg-rose-600 transition">
              <Facebook size={18} />
            </a>
            <a href={settings.socialLinks.twitter} className="bg-slate-800 p-2 rounded-full hover:bg-rose-600 transition">
              <Twitter size={18} />
            </a>
            <a href={settings.socialLinks.youtube} className="bg-slate-800 p-2 rounded-full hover:bg-rose-600 transition">
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">త్వరిత లింకులు</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-rose-400">మా గురించి</Link></li>
            <li><Link to="/contact" className="hover:text-rose-400">సంప్రదించండి</Link></li>
            <li><Link to="/privacy" className="hover:text-rose-400">ప్రైవసీ పాలసీ</Link></li>
            <li><Link to="/terms" className="hover:text-rose-400">నియమ నిబంధనలు</Link></li>
            <li><Link to="/admin/login" className="hover:text-rose-400">అడ్మిన్ లాగిన్</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">విభాగాలు</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {Object.values(NewsCategory).slice(0, 10).map((cat) => (
              <li key={cat}>
                <Link to={`/category/${cat}`} className="hover:text-rose-400">{cat}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">సంప్రదించండి</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-rose-500" />
              <span>హైదరాబాద్, తెలంగాణ, ఇండియా.</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-rose-500" />
              <span>{settings.contactPhone}</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-rose-500" />
              <span>{settings.contactEmail}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-xs">
        <p>&copy; {new Date().getFullYear()} గమనిక (GAMANIKA). All Rights Reserved.</p>
        <p className="mt-2 md:mt-0">Designed & Developed by GAMANIKA Tech Team</p>
      </div>
    </footer>
  );
};

export default Footer;
