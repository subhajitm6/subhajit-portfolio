import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import ThemeSelector from './ui/ThemeSelector';

const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Skills', to: 'skills' },
  { name: 'Experience', to: 'experience' },
  { name: 'Projects', to: 'projects' },
  { name: 'Education', to: 'education' },
  { name: 'Certifications', to: 'certifications' },
  { name: 'Contact', to: 'contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-300 ${
          scrolled
            ? 'bg-theme-1/90 backdrop-blur-xl border-b border-theme-3 py-3 shadow-xl'
            : 'bg-theme-1/50 backdrop-blur-md py-5 border-b border-theme-3/30'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Logo */}
          <Link to="hero" smooth duration={500} className="cursor-pointer group flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2"
            >
              <span className="text-lg sm:text-xl xl:text-2xl font-black font-heading tracking-tight text-theme-6">
                SUBHAJIT<span className="text-signature" style={{ color: 'var(--signature-accent)' }}>.DEV</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 min-w-0">
            <div className="flex items-center gap-0.5 bg-theme-2 px-1.5 py-1 rounded-full border border-theme-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-75}
                  spy
                  activeClass="!text-signature !bg-theme-1/85 shadow-[inset_0_-2px_0_var(--signature-accent)]"
                  className="px-2 xl:px-3 py-1.5 text-[10px] xl:text-[11px] font-semibold text-theme-5 hover:text-signature hover:bg-theme-3/45 cursor-pointer transition-all duration-200 rounded-full uppercase tracking-wider font-display whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <ThemeSelector />

            <Link
              to="contact"
              smooth
              duration={500}
              offset={-75}
              className="btn-signature text-[10px] xl:text-[11px] !px-3.5 xl:!px-5 !py-2 rounded-full cursor-pointer whitespace-nowrap flex-shrink-0"
            >
              SIGNAL ME
            </Link>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
            <ThemeSelector onOpen={() => setMobileOpen(false)} />

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-2xl text-theme-6 hover:text-theme-5 transition-colors bg-theme-2 hover:bg-theme-3/50 rounded-xl border border-theme-3 hover:border-theme-4 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Card */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-4 right-4 mt-2 bg-theme-2 rounded-2xl border border-theme-3 shadow-2xl overflow-hidden z-[85] lg:hidden p-4"
            >
              <div className="flex flex-col gap-1 max-h-[calc(100dvh-6rem)] overflow-y-auto">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.to}
                    smooth
                    duration={500}
                    offset={-75}
                    onClick={() => setMobileOpen(false)}
                    activeClass="!bg-theme-1 !text-signature border-l-4 border-signature"
                    spy
                    className="px-4 py-3 text-xs font-bold text-theme-5 hover:text-signature hover:bg-theme-3/45 rounded-xl cursor-pointer transition-all uppercase tracking-wider"
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="pt-2 mt-2 border-t border-theme-3/70">
                  <Link
                    to="contact"
                    smooth
                    duration={500}
                    offset={-75}
                    onClick={() => setMobileOpen(false)}
                    className="btn-signature w-full py-3 text-center text-xs font-bold uppercase tracking-wider rounded-xl block"
                  >
                    SIGNAL ME
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Dimmed backdrop rendered outside backdrop-blur nav so fixed inset-0 covers full viewport */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-theme-1/80 backdrop-blur-sm z-[75] lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
