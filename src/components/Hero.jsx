import { motion } from 'framer-motion';
import { HiArrowDown, HiDownload } from 'react-icons/hi';
import { Link } from 'react-scroll';
import { TypeAnimation } from 'react-type-animation';
import profilePic1 from '../assets/hero.png';
import profilePic2 from '../assets/profile2.jpg';
import profilePic3 from '../assets/profile3.jpg';
import profilePic4 from '../assets/profile4.jpg';
import profilePic5 from '../assets/profile5.jpg';
import profilePic6 from '../assets/profile6.jpg';
import profilePic7 from '../assets/profile7.jpg';
import collegePic from '../assets/college.jpg';
import freshersPic from '../assets/college-freshers.jpg';
import campusPic from '../assets/college-campus.jpg';
import holiPic from '../assets/festival-holi.jpg';
import ProfileGallery from './ui/ProfileGallery';

const profileImages = [
  { src: profilePic7, alt: 'Subhajit Manna - Studio Portrait' },
  { src: profilePic2, alt: 'Subhajit Manna - Portrait' },
  { src: holiPic, alt: 'Subhajit Manna - Festival of Colors' },
  { src: campusPic, alt: 'Subhajit Manna - Campus Life' },
  { src: freshersPic, alt: 'Subhajit Manna - College Refreshers' },
  { src: collegePic, alt: 'Subhajit Manna - College Life' },
  { src: profilePic6, alt: 'Subhajit Manna - Traditional Kurta' },
  { src: profilePic5, alt: 'Subhajit Manna - Retro Style' },
  { src: profilePic4, alt: 'Subhajit Manna - Studio Suit' },
  { src: profilePic3, alt: 'Subhajit Manna - Digital Creator' },
  { src: profilePic1, alt: 'Subhajit Manna - Full Stack Developer' },
];

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-web" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
        {/* Left Section: Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-1">
          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 sm:mb-6 tracking-tight font-heading leading-[1.08]"
          >
            <span className="text-theme-6">Hi, I'm </span>
            <span className="text-signature">Subhajit </span>
            <span className="text-theme-4">Manna</span>
          </motion.h1>

          {/* Role Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-6 sm:mb-8 min-h-[40px] flex items-center max-w-full"
          >
            <span className="inline-flex items-center gap-2 sm:gap-3 px-3.5 sm:px-4 py-1.5 rounded-full bg-theme-2 border border-theme-3 text-xs sm:text-base md:text-xl font-display text-theme-5 tracking-[0.14em] sm:tracking-widest uppercase">
              <span
                className="w-2 h-2 rounded-full bg-signature blink-dot flex-shrink-0"
                style={{ backgroundColor: 'var(--signature-accent, #1EFFA2)' }}
              />
              Full Stack Developer
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mb-8 sm:mb-10 min-h-[3.5rem] sm:min-h-[2.5rem] flex items-center justify-center lg:justify-start"
          >
            <span className="text-base sm:text-xl md:text-2xl font-light text-theme-5 italic leading-relaxed">
              <TypeAnimation
                sequence={[
                  'Laravel & React.js Full Stack Specialist',
                  2200,
                  'REST APIs, RBAC & Workflow Automation',
                  2200,
                  'SaaS Platforms & Payroll Automation',
                  2200,
                  'FastAPI & PostgreSQL Developer',
                  2200,
                  'Crafting secure, high-performance web systems',
                  2200,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="typing-cursor"
              />
            </span>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-6"
          >
            <Link to="projects" smooth duration={500} offset={-80} className="w-full sm:w-auto">
              <button className="w-full sm:w-auto btn-signature !px-6 sm:!px-8 group flex items-center justify-center gap-2">
                <span>View Projects</span>
                <HiArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
            </Link>

            <a href="/resume.pdf" className="w-full sm:w-auto" download>
              <button className="w-full sm:w-auto btn-outline !px-6 sm:!px-8 flex items-center justify-center gap-2">
                <HiDownload className="w-4 h-4 text-theme-4" />
                <span>Download Resume</span>
              </button>
            </a>
          </motion.div>
        </div>

        {/* Right Section: Interactive Profile Gallery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative order-2 flex justify-center lg:justify-end w-full"
        >
          <ProfileGallery images={profileImages} />
        </motion.div>
      </div>

      {/* Scroll Down Indicator (desktop/tall viewports only so it never overlaps mobile gallery) */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="hidden lg:block absolute bottom-6 xl:bottom-10 left-1/2 -translate-x-1/2 cursor-pointer opacity-85 hover:opacity-100 transition-opacity z-20"
      >
        <Link to="about" smooth duration={500}>
          <div className="w-6 h-10 border-2 border-theme-3 hover:border-signature bg-theme-2/50 rounded-full flex justify-center pt-2 transition-colors">
            <div className="w-1.5 h-2 bg-signature rounded-full" />
          </div>
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
