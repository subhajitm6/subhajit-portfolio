import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiAcademicCap, HiCheckCircle, HiBadgeCheck } from 'react-icons/hi';
import { SiPython } from 'react-icons/si';
import { VscSymbolMethod } from 'react-icons/vsc';

const certifications = [
  {
    title: 'Programming, Data Structures, and Algorithms Using Python',
    issuer: 'NPTEL (IIT Madras)',
    date: 'March 2021',
    icon: <SiPython className="w-6 h-6 text-theme-4" />,
  },
  {
    title: 'Problem Solving through Programming in C',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'April 2020',
    icon: <VscSymbolMethod className="w-6 h-6 text-theme-5" />,
  },
];

const Certifications = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certifications" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Accreditations
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Verified <span className="text-theme-4">Certifications</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Certification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group rounded-2xl p-4 sm:p-6 md:p-8 border border-theme-3 hover:border-signature/75 transition-all flex flex-col justify-between bg-theme-2 shadow-lg"
            >
              <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-theme-1 border border-theme-3 group-hover:border-signature/70 flex items-center justify-center flex-shrink-0 transition-colors">
                  {cert.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono text-theme-6 bg-theme-3/45 px-2.5 py-0.5 rounded border border-theme-3">
                      {cert.date}
                    </span>
                    <span
                      className="flex items-center gap-1 text-[11px] text-signature bg-theme-1 px-2.5 py-0.5 rounded-full border border-signature/60 font-medium"
                      style={{ color: 'var(--signature-accent, #1EFFA2)' }}
                    >
                      <HiCheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                      Verified
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-theme-6 group-hover:text-signature mb-2 font-heading leading-snug transition-colors">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-theme-5">
                    <HiAcademicCap className="w-4 h-4 text-theme-4 flex-shrink-0" />
                    <span>{cert.issuer}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
