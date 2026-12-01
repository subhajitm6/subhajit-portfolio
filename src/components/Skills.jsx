import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiJavascript, SiReact, SiLaravel, SiPhp, SiMysql,
  SiTailwindcss, SiGit, SiGithub, SiHtml5, SiPostgresql,
  SiMongodb, SiFastapi, SiPython, SiPostman, SiDocker,
  SiSupabase, SiVuedotjs, SiN8N
} from 'react-icons/si';
import { FaCss3Alt, FaJava } from "react-icons/fa";
import { HiServer, HiCode, HiDatabase, HiCog, HiCollection, HiCheckCircle } from 'react-icons/hi';
import { VscFileCode } from 'react-icons/vsc';

const skillCategories = [
  {
    title: 'Backend Engineering',
    subtitle: 'APIs & Server Architecture',
    color: 'text-theme-4',
    icon: <HiServer className="w-5 h-5 text-theme-4" />,
    skills: [
      { name: 'PHP', icon: <SiPhp /> },
      { name: 'Laravel', icon: <SiLaravel /> },
      { name: 'Python', icon: <SiPython /> },
      { name: 'FastAPI', icon: <SiFastapi /> },
      { name: 'REST APIs', icon: <HiServer /> },
    ],
  },
  {
    title: 'Frontend Development',
    subtitle: 'User Interfaces & Client State',
    color: 'text-theme-5',
    icon: <HiCode className="w-5 h-5 text-theme-5" />,
    skills: [
      { name: 'JavaScript (ES6+)', icon: <SiJavascript /> },
      { name: 'React.js', icon: <SiReact /> },
      { name: 'HTML5', icon: <SiHtml5 /> },
      { name: 'CSS3', icon: <FaCss3Alt /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'AJAX / jQuery', icon: <SiJavascript /> },
    ],
  },
  {
    title: 'Databases & Storage',
    subtitle: 'Data Modeling & Query Optimization',
    color: 'text-theme-4',
    icon: <HiDatabase className="w-5 h-5 text-theme-4" />,
    skills: [
      { name: 'MySQL', icon: <SiMysql /> },
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
    ],
  },
  {
    title: 'API Testing & Platforms',
    subtitle: 'Testing, Version Control & DevOps',
    color: 'text-theme-5',
    icon: <HiCog className="w-5 h-5 text-theme-5" />,
    skills: [
      { name: 'Swagger / OpenAPI', icon: <VscFileCode /> },
      { name: 'Postman', icon: <SiPostman /> },
      { name: 'Bruno', icon: <VscFileCode /> },
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'Supabase', icon: <SiSupabase /> },
    ],
  },
  {
    title: 'Additional Technologies',
    subtitle: 'Specialized Enterprise & App Tools',
    color: 'text-theme-4',
    icon: <HiCollection className="w-5 h-5 text-theme-4" />,
    skills: [
      { name: 'n8n', icon: <SiN8N /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'Vue.js', icon: <SiVuedotjs /> },
      { name: 'Microsoft Power Apps', icon: <HiCog /> },
      { name: 'SharePoint', icon: <HiDatabase /> },
    ],
  },
  {
    title: 'Core Software Concepts',
    subtitle: 'Architecture, Security & Methodologies',
    color: 'text-theme-5',
    icon: <HiCheckCircle className="w-5 h-5 text-signature" style={{ color: 'var(--signature-accent, #1EFFA2)' }} />,
    skills: [
      { name: 'System Design' },
      { name: 'Object-Oriented Programming (OOP)' },
      { name: 'MVC Architecture' },
      { name: 'Authentication & RBAC' },
      { name: 'Data Structures & Algorithms' },
      { name: 'Workflow Automation' },
      { name: 'API Testing Automation' },
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Background patterns */}
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Core <span className="text-theme-4">Architecture</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="rounded-2xl p-5 sm:p-6 lg:p-7 border border-theme-3 hover:border-signature/75 bg-theme-2 flex flex-col justify-between transition-all duration-300 group shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5 sm:mb-6 border-b border-theme-3/60 pb-4">
                  <div className="min-w-0 flex-1">
                    <h3 className={`text-lg sm:text-xl font-bold font-heading ${category.color} group-hover:text-theme-6 transition-colors`}>
                      {category.title}
                    </h3>
                    <p className="text-[11px] text-theme-5 uppercase tracking-wider mt-1">
                      {category.subtitle}
                    </p>
                  </div>
                  <div className="h-10 w-10 border border-theme-3 group-hover:border-signature group-hover:text-signature rounded-xl flex items-center justify-center bg-theme-3/30 group-hover:bg-theme-1 transition-colors flex-shrink-0">
                    {category.icon}
                  </div>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.15 }}
                      className={`group/badge flex items-center gap-2 px-3 py-1.5 rounded-lg border hover:bg-theme-1 hover:border-signature/80 text-theme-6 cursor-default transition-all ${
                        sIdx % 2 === 0
                          ? 'bg-theme-1 border-theme-3'
                          : 'bg-theme-3/30 border-theme-3/80'
                      }`}
                    >
                      {skill.icon && (
                        <span className={`${sIdx % 2 === 0 ? 'text-theme-4' : 'text-theme-5'} group-hover/badge:text-signature text-sm transition-colors`}>
                          {skill.icon}
                        </span>
                      )}
                      <span className="text-xs font-medium tracking-wide text-theme-5 group-hover/badge:text-theme-6 transition-colors">
                        {skill.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
