import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi';

const educationData = [
  {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'SKF Group of Institutions',
    university: 'Maulana Abul Kalam Azad University of Technology (MAKAUT)',
    duration: '2019 – 2023',
    grade: 'CGPA: 9 / 10',
    location: 'India',
    details: 'Comprehensive core coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, and Software Engineering.',
  },
];

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="education" className="section-padding relative overflow-hidden" ref={ref}>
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
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Academic Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Formal <span className="text-theme-4">Education</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Education Timeline / Cards */}
        <div className="space-y-6">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              whileHover={{ scale: 1.01 }}
              className="rounded-2xl p-5 sm:p-7 md:p-9 border border-theme-3 hover:border-signature/75 transition-all relative group bg-theme-2 shadow-lg"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                <div className="flex items-start gap-3.5 sm:gap-4 min-w-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-theme-3/40 border border-theme-4/60 group-hover:bg-signature group-hover:text-theme-1 group-hover:border-signature flex items-center justify-center flex-shrink-0 text-theme-5 text-xl sm:text-2xl transition-colors">
                    <HiAcademicCap />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-heading text-theme-6 group-hover:text-signature transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-theme-5 mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-theme-4 font-semibold mt-0.5">
                      {edu.university}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row flex-wrap md:flex-col items-center md:items-end justify-between gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-theme-3/50 flex-shrink-0 w-full md:w-auto">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-theme-5 bg-theme-1 px-3 py-1 rounded-full border border-theme-3 whitespace-nowrap">
                    <HiCalendar className="text-theme-4 flex-shrink-0" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center text-xs font-bold font-mono text-signature bg-theme-1 px-3 py-1 rounded-full border border-signature/70 whitespace-nowrap">
                    {edu.grade}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-theme-5 mb-4 ml-0 md:ml-16">
                <HiLocationMarker className="text-theme-4" />
                <span>{edu.location}</span>
              </div>

              <p className="text-xs sm:text-sm text-theme-5 leading-relaxed ml-0 md:ml-16 pt-3 border-t border-theme-3/50">
                {edu.details}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
