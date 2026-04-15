import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Heart } from 'lucide-react';
import { contactInfo } from '../data/content';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Branding */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-secondary to-secondary/60">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-lg">Suvidha</div>
                <div className="text-xs text-slate-400">Foundation</div>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering communities through education, research, sustainability, and women empowerment since 1995.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'About', href: '/about' },
                { label: 'Programs', href: '/programs' },
                { label: 'Gallery', href: '/gallery' }
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-slate-400 hover:text-secondary transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <a href={`tel:${contactInfo.phone}`} className="text-slate-400 hover:text-white transition">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="text-slate-400 hover:text-white transition">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-slate-400">Nagpur &amp; Hyderabad, India</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a href={contactInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-secondary flex items-center justify-center transition text-white">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={contactInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-slate-800 hover:bg-secondary flex items-center justify-center transition text-white">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-slate-400">
            <p>&copy; {currentYear} Suvidha Foundation (Suvidha Mahila Mandal). All rights reserved.</p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
              <a href="https://suvidhafoundationedutech.org/verify.php" className="hover:text-white transition">Verify Certificate</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
