import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-[#4DB6D6]/15 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-center md:text-left group">
            <span className="text-2xl font-bold font-heading text-[#E6F6FF] tracking-widest group-hover:text-[#1EFEA0] transition-colors">
              SUBHAJIT<span className="text-[#4DB6D6]">.DEV</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.4em] font-bold text-[#A9E4F7] mt-2 flex items-center justify-center md:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1EFEA0] blink-dot" />
              <span>Status: <span className="text-[#1EFEA0]">Available for work</span></span>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {[
              { icon: <FaGithub />, href: 'https://github.com/subhajitm6', label: 'GitHub', color: 'hover:text-[#1EFEA0] hover:border-[#1EFEA0]/50' },
              { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/subhajit-manna-1608651a9/', label: 'LinkedIn', color: 'hover:text-[#4DB6D6] hover:border-[#4DB6D6]/50' },
              { icon: <FaInstagram />, href: 'https://www.instagram.com/dev.subha.15/', label: 'Instagram', color: 'hover:text-[#1EFEA0] hover:border-[#1EFEA0]/50' },
              { icon: <FaEnvelope />, href: 'mailto:subhajitmanna367@gmail.com', label: 'Email', color: 'hover:text-[#4DB6D6] hover:border-[#4DB6D6]/50' },
              { isImage: true, icon: logo, href: 'https://nexmindx.onrender.com/', label: 'NexMindX', color: 'hover:border-[#1EFEA0]/50' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') || s.href.startsWith('mailto') ? '_blank' : '_self'}
                rel={s.href.startsWith('http') || s.href.startsWith('mailto') ? 'noopener noreferrer' : ''}
                aria-label={s.label}
                className={`w-12 h-12 rounded-xl glass-card flex items-center justify-center text-[#A9E4F7] border border-[#4DB6D6]/20 bg-[#104E6F]/40 transition-all duration-300 hover:-translate-y-2 shadow-lg ${s.color}`}
              >
                {s.isImage ? (
                  <img src={s.icon} alt={s.label} className="w-7 h-7 object-contain rounded" />
                ) : (
                  <div className="text-xl">{s.icon}</div>
                )}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[#4DB6D6]/20 text-center">
          <p className="text-xs text-[#A9E4F7] font-display tracking-widest uppercase">
            © {new Date().getFullYear()} Subhajit Manna • Crafted with Precision
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
