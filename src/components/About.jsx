import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiCode, HiLightningBolt, HiGlobe } from 'react-icons/hi';

const highlights = [
  {
    icon: <HiCode className="w-6 h-6" />,
    title: 'Clean Architecture',
    desc: 'Building scalable and maintainable web systems with precision.',
  },
  {
    icon: <HiLightningBolt className="w-6 h-6" />,
    title: 'High Performance',
    desc: 'Optimizing for speed and efficiency across all platforms.',
  },
  {
    icon: <HiGlobe className="w-6 h-6" />,
    title: 'Modern Ecosystem',
    desc: 'Leveraging the latest technologies to solve complex problems.',
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Digital <span className="text-theme-4">Specialist</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="rounded-2xl p-5 sm:p-8 lg:p-10 border border-theme-3 border-l-4 border-l-signature bg-theme-2 shadow-lg">
              <p className="text-theme-6 leading-relaxed text-base sm:text-lg md:text-xl mb-5 sm:mb-6">
                I am <span className="text-signature font-semibold" style={{ color: 'var(--signature-accent, #1EFFA2)' }}>Subhajit Manna</span>, a Full Stack Developer with <span className="text-signature font-semibold" style={{ color: 'var(--signature-accent, #1EFFA2)' }}>2+ years of experience</span> building scalable, secure, and user-centric web applications using <span className="text-signature font-semibold" style={{ color: 'var(--signature-accent, #1EFFA2)' }}>Laravel, PHP, React.js, FastAPI, PostgreSQL, and MySQL</span>.
              </p>
              <p className="text-theme-5 leading-relaxed text-sm sm:text-base mb-5 sm:mb-6">
                I specialize in <span className="text-signature font-medium" style={{ color: 'var(--signature-accent, #1EFFA2)' }}>REST API development, workflow automation, RBAC, database design, and full-stack application development</span>. My experience includes building enterprise payroll systems, retail management platforms, SaaS applications, and API testing automation tools.
              </p>
              <p className="text-theme-5/90 leading-relaxed text-sm sm:text-base">
                From designing robust backend architectures and optimizing database performance to building responsive, intuitive frontend experiences, I combine technical precision with a problem-solving mindset to deliver efficient, maintainable, and business-focused software.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5 pt-6 sm:pt-8">
                {[
                  { num: '2+', label: 'Years Experience' },
                  { num: '5+', label: 'Enterprise & SaaS Projects' },
                  { num: '20+', label: 'Technologies & Tools' },
                ].map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4, scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className={`text-center group p-4 rounded-xl bg-theme-1 border border-theme-3 hover:bg-theme-3/30 hover:border-signature/80 transition-all duration-300 cursor-default ${
                      idx === 2 ? 'min-[360px]:col-span-2 sm:col-span-1' : ''
                    }`}
                  >
                    <div className="text-2xl sm:text-3xl font-bold text-signature group-hover:text-theme-4 transition-colors">{stat.num}</div>
                    <div className="text-[10px] uppercase tracking-widest text-theme-5 group-hover:text-theme-6 mt-1.5 sm:mt-2 font-display transition-colors">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2 space-y-4 sm:space-y-6"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="rounded-xl p-4 sm:p-6 cursor-default group border border-theme-3 hover:border-signature/75 bg-theme-2 hover:bg-theme-2/90 transition-all duration-300 shadow-md"
              >
                <div className="flex items-center gap-3.5 sm:gap-5">
                  <div className="p-3 rounded-lg bg-theme-3/35 text-theme-5 group-hover:bg-signature group-hover:text-theme-1 transition-colors duration-300 border border-theme-3 group-hover:border-signature flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-theme-6 group-hover:text-signature transition-colors mb-1">{item.title}</h3>
                    <p className="text-sm text-theme-5 leading-snug">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
