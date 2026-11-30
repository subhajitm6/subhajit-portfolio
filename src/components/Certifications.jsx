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
    icon: <SiPython className="w-6 h-6 text-[#1EFEA0]" />,
    badgeColor: 'text-[#1EFEA0] bg-[#1EFEA0]/10 border-[#1EFEA0]/30',
  },
  {
    title: 'Problem Solving through Programming in C',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'April 2020',
    icon: <VscSymbolMethod className="w-6 h-6 text-[#4DB6D6]" />,
    badgeColor: 'text-[#4DB6D6] bg-[#4DB6D6]/10 border-[#4DB6D6]/30',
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
          className="text-center mb-16"
        >
          <span className="text-sm font-display text-[#1EFEA0] uppercase tracking-[0.4em] mb-4 block">
            Accreditations
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-[#E6F6FF]">
            Verified <span className="text-[#4DB6D6]">Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#1EFEA0] to-[#4DB6D6] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="rounded-2xl p-6 sm:p-8 border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/50 transition-all flex flex-col justify-between bg-[#104E6F]/60"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0B2A3D] border border-[#4DB6D6]/20 flex items-center justify-center flex-shrink-0">
                  {cert.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono text-[#A9E4F7] bg-[#0B2A3D] px-2.5 py-0.5 rounded border border-[#4DB6D6]/20">
                      {cert.date}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-[#1EFEA0] font-medium">
                      <HiCheckCircle className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#E6F6FF] mb-2 font-heading leading-snug">
                    {cert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#A9E4F7]">
                    <HiAcademicCap className="w-4 h-4 text-[#4DB6D6]" />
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
