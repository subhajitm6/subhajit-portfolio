import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { HiExternalLink, HiCode, HiCheck } from 'react-icons/hi';
import { SiReact, SiLaravel, SiJavascript, SiFastapi, SiGithub } from 'react-icons/si';
import { HiLightningBolt, HiDocumentReport } from 'react-icons/hi';

const projects = [
  {
    title: 'WorkPulse',
    subtitle: 'Full-Stack Productivity Platform',
    description:
      'A productivity and work management application for organizing tasks, managing projects, tracking daily work, and monitoring productivity.',
    tech: ['React.js', 'FastAPI', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    icon: <SiReact className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#1EFEA0]',
    highlights: [
      'Task Management & Project Tracking across workspaces',
      'Daily Work Logs with activity history & time tracking',
      'Productivity Analytics with visual metrics & progress summaries',
    ],
    liveUrl: 'https://work-pulse-q3tl.onrender.com/',
    githubUrl: 'https://github.com/subhajitm6/work-pulse',
  },
  {
    title: 'APIForge – API Testing & Automation Platform',
    subtitle: 'Automated Testing & Request Management',
    description:
      'A modern full-stack platform to build, execute, and manage API test collections with real-time test execution, response validation, and automated workflow tracking.',
    tech: ['React', 'Tailwind CSS', 'FastAPI', 'Python', 'PostgreSQL'],
    icon: <SiFastapi className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#4DB6D6]',
    highlights: [
      'Interactive request builder with automated test suite & assertion execution',
      'Environment variable management & real-time response latency analytics',
      'FastAPI + PostgreSQL backend engine delivering high-throughput test workflows',
    ],
    liveUrl: 'https://apiforge-xgbt.onrender.com/',
    githubUrl: 'https://github.com/subhajitm6/apiforge',
  },
  {
    title: 'HR & Payroll Automation Portal',
    subtitle: 'Enterprise Core System',
    description:
      'Role-based payroll and personnel workflow system automating employee records, leaves, salary calculations, and compliance reporting.',
    tech: ['Laravel', 'MySQL', 'AJAX', 'jQuery'],
    icon: <SiLaravel className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#1EFEA0]',
    highlights: [
      'Automated salary, bonus, and deduction logic cutting manual effort by 60%',
      'Automated payslip generation with email notifications & monthly digests',
      'AJAX live filtering, dashboards, and instant PDF report exports',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    title: 'Retail Sales & Order Management System',
    subtitle: 'Operations & Commerce Platform',
    description:
      'Centralized operations hub handling sales orders, product inventories, automated billing, and customer loyalty retention.',
    tech: ['Laravel', 'MySQL', 'AJAX', 'jQuery'],
    icon: <SiLaravel className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#4DB6D6]',
    highlights: [
      'Centralized order & product workflows reducing admin overhead by 50%',
      'Automated invoice generation & trigger-based email notifications',
      'Real-time sales performance metrics & customer loyalty tracking',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    title: 'Stock Price Predictor Web App',
    subtitle: 'Market Forecasting Platform',
    description:
      'Predictive analytics application that forecasts stock price trends using historical market datasets with responsive visualization dashboards.',
    tech: ['React.js', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL'],
    icon: <SiFastapi className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#1EFEA0]',
    highlights: [
      'Automated data cleaning & pipeline reducing prep effort by 50%',
      'Interactive visual charts for market trajectories and forecast trends',
      'Strict input validation interface cutting user errors by 40%',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    title: 'Digital Inspection & Document Management',
    subtitle: 'Field Workflow Automation',
    description:
      'Model-driven inspection form application with predefined rules, centralized document storage, and structured verification workflows.',
    tech: ['Power Apps', 'SharePoint', 'Dataverse', 'Workflows'],
    icon: <HiDocumentReport className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#4DB6D6]',
    highlights: [
      'Model-driven inspection forms cutting manual data entry by 50%',
      'Centralized SharePoint integration cutting document retrieval time by 40%',
      'Standardized validation controls cutting entry inaccuracies by 45%',
    ],
    liveUrl: '',
    githubUrl: '',
  },
  {
    title: 'GitHub Profile Finder',
    subtitle: 'Developer Tool & Search Platform',
    description:
      'A responsive web application built with React.js and Tailwind CSS that allows users to search for GitHub usernames and explore public developer profiles and repository statistics using the GitHub REST API.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'GitHub REST API'],
    icon: <SiGithub className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#1EFEA0]',
    highlights: [
      'Instant username search fetching real-time public GitHub developer profiles',
      'Displays avatar, bio, follower/following counts, and public repositories',
      'Clean responsive layout with integrated loading & error state handling',
    ],
    liveUrl: 'https://github-profile-finder-vuxn.onrender.com/',
    githubUrl: '',
  },
  {
    title: 'Crypto Tracker',
    subtitle: 'Market Intelligence Dashboard',
    description:
      'Real-time cryptocurrency tracking application featuring live data visualizations, active market movements, and portfolio tracking.',
    tech: ['React.js', 'Tailwind CSS', 'REST API', 'Charts'],
    icon: <SiReact className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#4DB6D6]',
    highlights: [
      'Live crypto ticker feeds with interactive pricing charts',
      'Clean responsive layout with instant search and trending metrics',
    ],
    liveUrl: 'https://crypto-place-28xa.onrender.com/',
    githubUrl: 'https://github.com/subhajitm6/crypto-place',
  },
  {
    title: 'Smart Expense (Cash Flow)',
    subtitle: 'Financial Intelligence Tool',
    description:
      'Interactive budget tracking application with visual breakdown analytics, category insights, and local data persistence.',
    tech: ['JavaScript', 'Charts', 'Tailwind CSS', 'LocalDB'],
    icon: <SiJavascript className="w-10 h-10" />,
    color: 'from-[#104E6F] to-[#0B2A3D]',
    accentColor: 'text-[#1EFEA0]',
    highlights: [
      'Income/expense categorization and visual budgetary charts',
      'Persistent client state and transaction history analytics',
    ],
    liveUrl: 'https://cash-flow--msubhajit.replit.app',
    githubUrl: '',
  },
];

const ProjectCard = ({ project, i, isInView }) => {
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: i * 0.12, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className="group relative h-full flex flex-col"
    >
      <div className="rounded-3xl overflow-hidden border border-[#4DB6D6]/20 group-hover:border-[#1EFEA0]/50 bg-[#104E6F] h-full flex flex-col shadow-md group-hover:shadow-xl transition-all duration-300">
        {/* Card Header Area */}
        <div className={`h-40 bg-[#0B2A3D] relative overflow-hidden flex items-center justify-center p-6 border-b border-[#4DB6D6]/20 group-hover:border-[#1EFEA0]/30 transition-colors`}>
          {/* Subtle geometric line pattern inside card header */}
          <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />
          
          <motion.div
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={`relative z-10 ${project.accentColor} transition-transform duration-300`}
          >
            {project.icon}
          </motion.div>
        </div>

        {/* Card Content */}
        <div className="p-7 flex-1 flex flex-col justify-between">
            <div>
              <div className="mb-3">
                <h3 className="text-xl font-bold text-[#E6F6FF] font-heading group-hover:text-[#1EFEA0] transition-colors">
                  {project.title}
                </h3>
                <p className={`text-[11px] font-display tracking-widest uppercase mt-1 ${project.accentColor}`}>
                  {project.subtitle}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#A9E4F7] mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <ul className="space-y-1.5 mb-5 bg-[#0B2A3D] p-3 rounded-xl border border-[#4DB6D6]/15 group-hover:border-[#4DB6D6]/30 transition-colors">
                  {project.highlights.map((hl, hlIdx) => (
                    <li key={hlIdx} className="text-xs text-[#A9E4F7] flex items-start gap-2">
                      <span className="text-[#1EFEA0] mt-0.5 flex-shrink-0 blink-dot">
                        <HiCheck className="w-3.5 h-3.5" />
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tech Cluster */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech.map((t) => (
                  <motion.span
                    key={t}
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.15 }}
                    className="text-[10px] font-medium text-[#E6F6FF] bg-[#0B2A3D] border border-[#4DB6D6]/20 hover:border-[#1EFEA0]/40 px-2.5 py-1 rounded-md tracking-tight uppercase transition-colors cursor-default"
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Actions: only render valid links */}
            {hasLinks ? (
              <div className="flex gap-3 pt-3 border-t border-[#0B2A3D]/40">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary py-2 text-[11px] text-center flex items-center justify-center gap-1.5"
                  >
                    <HiExternalLink className="w-3.5 h-3.5" />
                    LIVE DEMO
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-outline py-2 text-[11px] text-center flex items-center justify-center gap-1.5 border-[#4DB6D6]/40 text-[#4DB6D6]"
                  >
                    <HiCode className="w-3.5 h-3.5" />
                    SOURCE
                  </a>
                )}
              </div>
            ) : (
              <div className="pt-3 border-t border-[#0B2A3D]/40 flex items-center justify-between text-[11px] text-[#A9E4F7]">
                <span className="italic flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1EFEA0] blink-dot" />
                  Enterprise / Internal System
                </span>
                <span className="font-mono text-[10px] uppercase text-[#A9E4F7]">Validated</span>
              </div>
            )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-display text-[#1EFEA0] uppercase tracking-[0.4em] mb-4 block">
            Portfolio Showcase
          </span>
          <h2 className="text-4xl md:text-6xl font-bold font-heading text-[#E6F6FF]">
            Featured <span className="text-[#4DB6D6]">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB6D6] mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} i={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
