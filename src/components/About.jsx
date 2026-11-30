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
          className="text-center mb-16"
        >
          <span className="text-sm font-display text-[#1EFEA0] uppercase tracking-[0.4em] mb-4 block">
            About Me
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-[#E6F6FF]">
            Digital <span className="text-[#4DB6D6]">Specialist</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB6D6] mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-8 sm:p-10 border-l-4 border-[#1EFEA0] bg-[#104E6F]">
              <p className="text-[#E6F6FF] leading-relaxed text-xl mb-6">
                I am <span className="text-[#1EFEA0] font-semibold">Subhajit Manna</span>, a Full Stack Developer with <span className="text-[#4DB6D6] font-semibold">2+ years of experience</span> building secure, data-driven web applications using <span className="text-[#E6F6FF] font-medium">Laravel, PHP, React.js, and MySQL</span>.
              </p>
              <p className="text-[#A9E4F7] leading-relaxed mb-6">
                I specialize in <span className="text-[#4DB6D6] font-medium">REST API development, workflow automation, role-based access control (RBAC), and dashboard engineering</span>. My work spans enterprise payroll automation, retail management systems, and SaaS API testing platforms.
              </p>
              <p className="text-[#A9E4F7] leading-relaxed">
                Whether architecting scalable backend APIs, optimizing relational schemas, or crafting fluid responsive interfaces, I focus on measurable business impact, clean MVC architecture, and exceptional user experience.
              </p>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8">
                {[
                  { num: '2+', label: 'Years Experience' },
                  { num: '5+', label: 'Enterprise & SaaS Projects' },
                  { num: '20+', label: 'Technologies & Tools' },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4, scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    className="text-center group p-4 rounded-xl bg-[#0B2A3D] border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/50 transition-colors duration-300 cursor-default"
                  >
                    <div className="text-3xl font-bold text-[#1EFEA0] group-hover:text-[#4DB6D6] transition-colors">{stat.num}</div>
                    <div className="text-[10px] uppercase tracking-widest text-[#A9E4F7] group-hover:text-[#E6F6FF] mt-2 font-display transition-colors">{stat.label}</div>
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
            className="lg:col-span-2 space-y-6"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + i * 0.15 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="rounded-xl p-6 cursor-default group border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/50 bg-[#104E6F] transition-all duration-300"
              >
                <div className="flex items-center gap-5">
                  <div className="p-3 rounded-lg bg-[#0B2A3D] text-[#1EFEA0] group-hover:bg-[#1EFEA0] group-hover:text-[#0B2A3D] transition-colors duration-300 border border-[#4DB6D6]/20">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#E6F6FF] group-hover:text-[#1EFEA0] transition-colors mb-1">{item.title}</h3>
                    <p className="text-sm text-[#A9E4F7] leading-snug">{item.desc}</p>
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
