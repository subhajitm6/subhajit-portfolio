import { FaGithub, FaLinkedinIn, FaInstagram, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-theme-3/60 bg-theme-2/25 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-15 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="text-center md:text-left group">
            <span className="text-xl sm:text-2xl font-bold font-heading text-theme-6 tracking-widest group-hover:text-theme-5 transition-colors">
              SUBHAJIT<span className="text-signature" style={{ color: 'var(--signature-accent)' }}>.DEV</span>
            </span>
            <p className="text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.4em] font-bold text-theme-5 mt-2 flex items-center justify-center md:justify-start gap-2">
              <span
                className="w-2 h-2 rounded-full bg-signature blink-dot flex-shrink-0"
                style={{ backgroundColor: 'var(--signature-accent, #1EFFA2)' }}
              />
              <span>Status: <span className="text-signature">Available for work</span></span>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {[
              { icon: <FaGithub />, href: 'https://github.com/subhajitm6', label: 'GitHub', color: 'hover:text-signature hover:border-signature hover:bg-theme-1' },
              { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/subhajit-manna-1608651a9/', label: 'LinkedIn', color: 'hover:text-signature hover:border-signature hover:bg-theme-1' },
              { icon: <FaInstagram />, href: 'https://www.instagram.com/dev.subha.15/', label: 'Instagram', color: 'hover:text-signature hover:border-signature hover:bg-theme-1' },
              { icon: <FaEnvelope />, href: 'mailto:subhajitmanna367@gmail.com', label: 'Email', color: 'hover:text-signature hover:border-signature hover:bg-theme-1' },
              { isImage: true, icon: logo, href: 'https://nexmindx.onrender.com/', label: 'NexMindX', color: 'hover:border-signature hover:bg-theme-1' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') || s.href.startsWith('mailto') ? '_blank' : '_self'}
                rel={s.href.startsWith('http') || s.href.startsWith('mailto') ? 'noopener noreferrer' : ''}
                aria-label={s.label}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-theme-5 border border-theme-3 bg-theme-2 transition-all duration-300 hover:-translate-y-2 shadow-lg ${s.color}`}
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
        <div className="mt-12 pt-8 border-t border-theme-3/50 text-center">
          <p className="text-xs text-theme-5 font-display tracking-widest uppercase">
            © {new Date().getFullYear()} <span className="text-theme-6">Subhajit Manna</span> • Crafted with <span className="text-theme-4">Precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
