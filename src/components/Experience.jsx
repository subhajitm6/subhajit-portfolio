import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiBriefcase, HiCalendar, HiLocationMarker } from 'react-icons/hi';

const experiences = [
  {
    company: 'BWJ TECH SOLUTIONS PVT. LTD.',
    role: 'Full Stack Developer',
    period: '2025 – Present',
    location: 'India',
    summary: 'Building secure, data-driven web applications, REST APIs, and automated enterprise workflows using Laravel, React.js, and MySQL.',
    projects: [
      {
        name: 'SaaS API Test Automation Platform',
        tech: ['Laravel', 'React.js', 'Swagger', 'MySQL'],
        points: [
          'Built a SaaS platform for automated API testing with Swagger-based test generation, reducing manual testing effort by 70%.',
          'Implemented real-time execution monitoring, pass/fail analytics, response-time tracking, and automated PDF reports, improving debugging efficiency by 55%.',
          'Developed reusable dashboard components, reducing repetitive frontend development work by 35%.',
        ],
      },
      {
        name: 'HR & Payroll Automation Portal',
        tech: ['Laravel', 'MySQL', 'AJAX', 'jQuery'],
        points: [
          'Developed a role-based payroll management system covering employee management, attendance, leave, reimbursements, salary calculations, deductions, and bonuses, reducing manual processing effort by 60%.',
          'Automated payslip generation, email notifications, and monthly reporting, improving payroll efficiency by 50%.',
          'Implemented AJAX filtering, live status updates, dashboards, and PDF exports, reducing employee data retrieval time by 40%.',
        ],
      },
      {
        name: 'Retail Sales & Order Management System',
        tech: ['Laravel', 'MySQL', 'AJAX', 'jQuery'],
        points: [
          'Centralized product, sales, customer, and order management, reducing manual administrative work by 50%.',
          'Automated invoicing, email notifications, sales analytics, and customer loyalty tracking, improving operational efficiency by 45%.',
        ],
      },
    ],
    tech: ['Laravel', 'PHP', 'React.js', 'MySQL', 'REST APIs', 'Swagger', 'AJAX', 'jQuery'],
  },
  {
    company: 'SIGILO TECHNOLOGY PVT. LTD.',
    role: 'Power Apps Developer',
    period: '2023 – 2024',
    location: 'India',
    summary: 'Engineered model-driven enterprise workflows and standardized digital inspection systems.',
    projects: [
      {
        name: 'Digital Inspection & Document Management App',
        tech: ['Microsoft Power Apps', 'SharePoint'],
        points: [
          'Developed a model-driven inspection form with predefined fields, validation rules, and structured workflows, reducing manual data entry by 50%.',
          'Integrated Power Apps with SharePoint for centralized document management, reducing document retrieval time by 40%.',
          'Standardized inspection workflows and validation controls, reducing inaccurate data entries by 45%.',
        ],
      },
    ],
    tech: ['Microsoft Power Apps', 'SharePoint', 'Microsoft Dataverse', 'Workflows'],
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-20"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Career History
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Professional <span className="text-theme-4">Journey</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-[16px] sm:left-[20px] md:left-1/2 top-0 bottom-0 w-[2px] md:-translate-x-[1px] bg-gradient-to-b from-theme-3 via-theme-4 to-theme-3" />

          <div className="space-y-10 sm:space-y-14 md:space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  i % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Node */}
                <div className="absolute left-[16px] sm:left-[20px] md:left-1/2 top-0 -translate-x-1/2 flex items-center justify-center z-20">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-signature bg-theme-1 flex items-center justify-center p-1.5 sm:p-2 shadow-sm">
                    <HiBriefcase className="text-signature w-full h-full" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="w-auto md:w-[45%] ml-10 sm:ml-12 md:ml-0 mt-1 md:mt-0">
                  <div className="rounded-2xl p-4 sm:p-6 lg:p-8 border border-theme-3 hover:border-signature/75 shadow-lg relative group bg-theme-2 transition-colors duration-300">
                    {/* Role & Company */}
                    <div className="mb-4">
                      <div className="flex flex-wrap items-start sm:items-center justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold text-theme-6 group-hover:text-theme-5 font-heading transition-colors">{exp.role}</h3>
                        <span
                          className="text-[10px] font-display px-2.5 py-1 rounded-full border font-semibold whitespace-nowrap text-signature bg-theme-1 border-signature/60"
                          style={{ color: 'var(--signature-accent, #1EFFA2)' }}
                        >
                           {exp.period}
                        </span>
                      </div>
                      <p className="text-theme-4 font-bold text-xs sm:text-sm tracking-widest uppercase">{exp.company}</p>
                    </div>

                    {/* Location */}
                    <div className="flex items-center gap-2 text-theme-5 text-xs mb-4">
                      <HiLocationMarker className="text-signature flex-shrink-0" />
                      <span>{exp.location}</span>
                    </div>

                    {exp.summary && (
                      <p className="text-xs text-theme-6/95 italic mb-5 leading-relaxed bg-theme-1 p-3.5 rounded-xl border border-theme-3/70 border-l-4 border-l-signature">
                        {exp.summary}
                      </p>
                    )}

                    {/* Projects under this experience */}
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="space-y-4 sm:space-y-5 mb-6">
                        {exp.projects.map((proj, pIdx) => (
                          <div key={pIdx} className="bg-theme-1 p-3.5 sm:p-4 rounded-xl border border-theme-3/80 hover:border-theme-4/70 transition-colors">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                              <h4 className="text-sm font-bold text-theme-6 font-heading">
                                {proj.name}
                              </h4>
                              <div className="flex flex-wrap gap-1">
                                {proj.tech.map((t) => (
                                  <span key={t} className="text-[9px] px-2 py-0.5 rounded bg-theme-3/45 border border-theme-3 text-theme-5 font-mono">
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <ul className="space-y-2 mt-2">
                              {proj.points.map((pt, ptIdx) => (
                                <li key={ptIdx} className="text-xs text-theme-5 flex items-start gap-2.5 leading-relaxed">
                                  <span
                                    className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0 blink-dot bg-signature"
                                    style={{ backgroundColor: 'var(--signature-accent, #1EFFA2)' }}
                                  />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Tech used */}
                    <div className="flex flex-wrap gap-2 border-t border-theme-3/50 pt-4">
                      {exp.tech.map((t, tIdx) => (
                        <span
                          key={t}
                          className={`px-2.5 py-1 text-[10px] font-medium rounded-full border transition-colors ${
                            tIdx % 2 === 0
                              ? 'bg-theme-1 border-theme-3 text-theme-5 hover:bg-theme-3/50 hover:text-theme-6 hover:border-theme-4'
                              : 'bg-theme-3/35 border-theme-3 text-theme-6 hover:bg-theme-4 hover:text-theme-on-accent hover:border-theme-4'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
