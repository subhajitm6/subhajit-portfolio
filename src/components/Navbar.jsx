import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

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
            ? 'bg-[#0B2A3D]/90 backdrop-blur-xl border-b border-[#4DB6D6]/20 py-3 shadow-xl'
            : 'bg-[#0B2A3D]/40 backdrop-blur-md py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link to="hero" smooth duration={500} className="cursor-pointer group flex-shrink-0">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-2"
            >
              <span className="text-xl sm:text-2xl font-black font-heading tracking-tight text-[#E6F6FF]">
                SUBHAJIT<span className="text-[#1EFEA0] group-hover:text-[#4DB6D6] transition-colors">.DEV</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5">
            <div className="flex items-center gap-1 bg-[#104E6F] px-2 py-1.5 rounded-full border border-[#4DB6D6]/20">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth
                  duration={500}
                  offset={-75}
                  spy
                  activeClass="!text-[#0B2A3D] !bg-[#1EFEA0]"
                  className="px-2.5 xl:px-3.5 py-1.5 text-[11px] xl:text-xs font-semibold text-[#A9E4F7] hover:text-[#E6F6FF] cursor-pointer transition-all duration-200 rounded-full uppercase tracking-wider font-display whitespace-nowrap"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <Link
              to="contact"
              smooth
              duration={500}
              offset={-75}
              className="btn-primary text-[11px] xl:text-xs px-5 py-2 rounded-full cursor-pointer whitespace-nowrap flex-shrink-0"
            >
              SIGNAL ME
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-2xl text-[#E6F6FF] hover:text-[#1EFEA0] transition-colors bg-[#104E6F]/70 rounded-xl border border-[#4DB6D6]/30 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>

        {/* Mobile Menu Backdrop & Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Dimmed backdrop to close when clicking outside */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 top-[65px] bg-[#0B2A3D]/70 backdrop-blur-sm z-[75] lg:hidden"
              />

              {/* Menu Card */}
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-full left-4 right-4 mt-2 bg-[#0B2A3D] rounded-2xl border border-[#4DB6D6]/30 shadow-2xl overflow-hidden z-[80] lg:hidden p-4"
              >
                <div className="flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.to}
                      smooth
                      duration={500}
                      offset={-75}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 text-xs font-bold text-[#A9E4F7] hover:text-[#0B2A3D] hover:bg-[#1EFEA0] rounded-xl cursor-pointer transition-all uppercase tracking-wider"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <div className="pt-2 mt-2 border-t border-[#4DB6D6]/20">
                    <Link
                      to="contact"
                      smooth
                      duration={500}
                      offset={-75}
                      onClick={() => setMobileOpen(false)}
                      className="btn-primary w-full py-3 text-center text-xs font-bold uppercase tracking-wider rounded-xl block"
                    >
                      SIGNAL ME
                    </Link>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
