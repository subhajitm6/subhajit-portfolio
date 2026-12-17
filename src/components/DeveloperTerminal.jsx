import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const COMMAND_LIST = [
  { name: 'help', desc: 'Display all available commands' },
  { name: 'about', desc: 'Display professional introduction' },
  { name: 'skills', desc: 'Display technical skills' },
  { name: 'experience', desc: 'Display professional experience' },
  { name: 'projects', desc: 'Display projects with clickable links' },
  { name: 'education', desc: 'Display educational background' },
  { name: 'github', desc: 'Open GitHub profile' },
  { name: 'linkedin', desc: 'Open LinkedIn profile' },
  { name: 'resume', desc: 'Open or download résumé' },
  { name: 'contact', desc: 'Display contact information' },
  { name: 'whoami', desc: 'Display short developer introduction' },
  { name: 'neofetch', desc: 'Display developer profile summary' },
  { name: 'date', desc: 'Display the current date' },
  { name: 'history', desc: 'Display previously executed commands' },
  { name: 'clear', desc: 'Clear terminal output' },
];

const SUGGESTED_COMMANDS = ['help', 'about', 'skills', 'projects', 'neofetch', 'clear'];

const renderLink = (label, href, download = false) => (
  <a
    href={href}
    target={download ? undefined : '_blank'}
    rel={download ? undefined : 'noopener noreferrer'}
    download={download || undefined}
    className="text-signature underline underline-offset-4 hover:text-theme-4 transition-colors break-all"
  >
    {label}
  </a>
);

const buildCommandOutput = (cmd, commandHistory) => {
  switch (cmd) {
    case 'help':
      return (
        <div className="space-y-1.5">
          <p className="text-theme-6 font-semibold mb-2">Available Commands:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
            {COMMAND_LIST.map((item) => (
              <div key={item.name} className="flex items-baseline gap-2 text-xs sm:text-sm">
                <span className="text-signature font-semibold min-w-[92px]">{item.name}</span>
                <span className="text-theme-5">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'about':
      return (
        <div className="space-y-2 text-theme-5 leading-relaxed">
          <p className="text-theme-6 font-semibold">Subhajit Manna — Full Stack Developer</p>
          <p>
            Full Stack Developer with 2+ years of experience building scalable, secure, and
            user-centric web applications using Laravel, PHP, React.js, FastAPI, PostgreSQL, and
            MySQL.
          </p>
          <p>
            Specialized in REST API development, workflow automation, RBAC, database design, and
            delivering enterprise payroll systems, retail platforms, SaaS applications, and API
            testing automation tools.
          </p>
        </div>
      );

    case 'skills':
      return (
        <div className="space-y-1.5 text-theme-5">
          <p className="text-theme-6 font-semibold mb-1">Technical Stack:</p>
          <p><span className="text-theme-4 font-semibold">Backend:</span> PHP, Laravel, Python, FastAPI, REST APIs</p>
          <p><span className="text-theme-4 font-semibold">Frontend:</span> JavaScript (ES6+), React.js, HTML5, CSS3, Tailwind CSS, AJAX / jQuery</p>
          <p><span className="text-theme-4 font-semibold">Databases:</span> MySQL, PostgreSQL, MongoDB</p>
          <p><span className="text-theme-4 font-semibold">API &amp; DevOps:</span> Swagger / OpenAPI, Postman, Bruno, Git, GitHub, Docker, Supabase, n8n</p>
          <p><span className="text-theme-4 font-semibold">Additional:</span> Java, Vue.js, Microsoft Power Apps, SharePoint</p>
          <p><span className="text-theme-4 font-semibold">Concepts:</span> System Design, OOP, MVC Architecture, Authentication &amp; RBAC, DSA, Workflow Automation</p>
        </div>
      );

    case 'experience':
      return (
        <div className="space-y-3 text-theme-5">
          <div>
            <p className="text-theme-6 font-semibold">
              Full Stack Developer — BWJ Tech Solutions Pvt. Ltd.{' '}
              <span className="text-signature text-xs">(2025 – Present)</span>
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 mt-1">
              <li>SaaS API Test Automation Platform (Laravel, React.js, Swagger, MySQL)</li>
              <li>HR &amp; Payroll Automation Portal (Laravel, MySQL, AJAX, jQuery)</li>
              <li>Retail Sales &amp; Order Management System (Laravel, MySQL, AJAX, jQuery)</li>
            </ul>
          </div>
          <div>
            <p className="text-theme-6 font-semibold">
              Power Apps Developer — Sigilo Technology Pvt. Ltd.{' '}
              <span className="text-signature text-xs">(2023 – 2024)</span>
            </p>
            <ul className="list-disc list-inside text-xs sm:text-sm space-y-1 mt-1">
              <li>Digital Inspection &amp; Document Management App (Microsoft Power Apps, SharePoint)</li>
            </ul>
          </div>
        </div>
      );

    case 'projects':
      return (
        <div className="space-y-2.5 text-theme-5">
          <p className="text-theme-6 font-semibold">Featured Projects:</p>
          <div>
            <p className="text-theme-6 font-medium">1. WorkPulse — Full-Stack Productivity Platform</p>
            <p className="text-xs">
              Live: {renderLink('work-pulse-q3tl.onrender.com', 'https://work-pulse-q3tl.onrender.com/')} |{' '}
              Source: {renderLink('github.com/subhajitm6/work-pulse', 'https://github.com/subhajitm6/work-pulse')}
            </p>
          </div>
          <div>
            <p className="text-theme-6 font-medium">2. APIForge — API Testing &amp; Automation Platform</p>
            <p className="text-xs">
              Live: {renderLink('apiforge-xgbt.onrender.com', 'https://apiforge-xgbt.onrender.com/')} |{' '}
              Source: {renderLink('github.com/subhajitm6/apiforge', 'https://github.com/subhajitm6/apiforge')}
            </p>
          </div>
          <div>
            <p className="text-theme-6 font-medium">3. GitHub Profile Finder</p>
            <p className="text-xs">
              Live: {renderLink('github-profile-finder-vuxn.onrender.com', 'https://github-profile-finder-vuxn.onrender.com/')}
            </p>
          </div>
          <div>
            <p className="text-theme-6 font-medium">4. Crypto Tracker</p>
            <p className="text-xs">
              Live: {renderLink('crypto-place-28xa.onrender.com', 'https://crypto-place-28xa.onrender.com/')} |{' '}
              Source: {renderLink('github.com/subhajitm6/crypto-place', 'https://github.com/subhajitm6/crypto-place')}
            </p>
          </div>
          <div>
            <p className="text-theme-6 font-medium">5. Smart Expense (Cash Flow)</p>
            <p className="text-xs">
              Live: {renderLink('cash-flow--msubhajit.replit.app', 'https://cash-flow--msubhajit.replit.app')}
            </p>
          </div>
          <p className="text-xs text-theme-4">
            Enterprise internal systems: HR &amp; Payroll Automation Portal, Retail Sales &amp; Order Management System, Digital Inspection &amp; Document Management.
          </p>
        </div>
      );

    case 'education':
      return (
        <div className="space-y-1 text-theme-5">
          <p className="text-theme-6 font-semibold">B.Tech in Computer Science Engineering</p>
          <p>SKF Group Of Institutions (MAKAUT University)</p>
          <p className="text-xs">
            Duration: <span className="text-theme-4">2019 – 2023</span> | Grade:{' '}
            <span className="text-signature font-semibold">CGPA: 9 / 10</span>
          </p>
        </div>
      );

    case 'github':
      if (typeof window !== 'undefined') {
        window.open('https://github.com/subhajitm6', '_blank', 'noopener,noreferrer');
      }
      return (
        <p className="text-theme-5">
          Opening GitHub profile: {renderLink('https://github.com/subhajitm6', 'https://github.com/subhajitm6')}
        </p>
      );

    case 'linkedin':
      if (typeof window !== 'undefined') {
        window.open('https://www.linkedin.com/in/subhajit-manna-1608651a9/', '_blank', 'noopener,noreferrer');
      }
      return (
        <p className="text-theme-5">
          Opening LinkedIn profile:{' '}
          {renderLink('https://www.linkedin.com/in/subhajit-manna-1608651a9/', 'https://www.linkedin.com/in/subhajit-manna-1608651a9/')}
        </p>
      );

    case 'resume':
      if (typeof window !== 'undefined') {
        window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
      }
      return (
        <p className="text-theme-5">
          Opening résumé: {renderLink('Download / View resume.pdf', '/resume.pdf', true)}
        </p>
      );

    case 'contact':
      return (
        <div className="space-y-1 text-theme-5">
          <p><span className="text-theme-4 font-semibold">Email:</span> {renderLink('subhajitmanna367@gmail.com', 'mailto:subhajitmanna367@gmail.com')}</p>
          <p><span className="text-theme-4 font-semibold">Phone:</span> +91 8910443107</p>
          <p><span className="text-theme-4 font-semibold">Location:</span> India</p>
          <p><span className="text-theme-4 font-semibold">GitHub:</span> {renderLink('github.com/subhajitm6', 'https://github.com/subhajitm6')}</p>
          <p><span className="text-theme-4 font-semibold">LinkedIn:</span> {renderLink('linkedin.com/in/subhajit-manna-1608651a9', 'https://www.linkedin.com/in/subhajit-manna-1608651a9/')}</p>
        </div>
      );

    case 'whoami':
      return (
        <p className="text-theme-5">
          <span className="text-signature font-semibold">Subhajit Manna</span> — Full Stack Developer
          with 2+ years of experience in Laravel, PHP, React.js, FastAPI, PostgreSQL, and MySQL.
        </p>
      );

    case 'neofetch':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 items-start">
          <pre className="text-signature text-[11px] sm:text-xs leading-tight font-mono select-none">
{`   _____ __  ___
  / ___//  |/  /
  \\__ \\/ /|_/ / 
 ___/ / /  / /  
/____/_/  /_/   `}
          </pre>
          <div className="space-y-0.5 text-xs sm:text-sm text-theme-5">
            <p className="text-theme-6 font-semibold">subhajit@portfolio</p>
            <p className="text-theme-3">-------------------</p>
            <p><span className="text-theme-4 font-semibold">Role:</span> Full Stack Developer</p>
            <p><span className="text-theme-4 font-semibold">Experience:</span> 2+ Years</p>
            <p><span className="text-theme-4 font-semibold">Core Stack:</span> Laravel, PHP, React.js, FastAPI, MySQL, PostgreSQL</p>
            <p><span className="text-theme-4 font-semibold">Location:</span> India</p>
            <p><span className="text-theme-4 font-semibold">Status:</span> <span className="text-signature">Available for work</span></p>
          </div>
        </div>
      );

    case 'date':
      return <p className="text-theme-5">{new Date().toString()}</p>;

    case 'history':
      return commandHistory.length === 0 ? (
        <p className="text-theme-5">No commands executed yet.</p>
      ) : (
        <div className="space-y-0.5 text-theme-5">
          {commandHistory.map((item, index) => (
            <p key={`${item}-${index}`}>
              <span className="text-theme-4 mr-2">{index + 1}.</span>
              <span>{item}</span>
            </p>
          ))}
        </div>
      );

    default:
      return (
        <p className="text-theme-5">
          Command not found: <span className="text-theme-6 font-semibold">&quot;{cmd}&quot;</span>. Type{' '}
          <span className="text-signature font-semibold">&apos;help&apos;</span> to see available commands.
        </p>
      );
  }
};

const DeveloperTerminal = () => {
  const sectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const inputRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const [input, setInput] = useState('');
  const [entries, setEntries] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [entries]);

  const executeCommand = (rawCommand) => {
    const trimmed = rawCommand.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    const nextHistory = [...commandHistory, trimmed];
    setCommandHistory(nextHistory);
    setHistoryIndex(-1);

    if (normalized === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    const output = buildCommandOutput(normalized, commandHistory);
    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        command: trimmed,
        output,
      },
    ]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length === 0) return;
      const nextIdx =
        historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(commandHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(commandHistory[nextIdx]);
      }
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const matches = COMMAND_LIST.map((c) => c.name).filter((name) =>
        name.startsWith(partial)
      );
      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        setEntries((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${prev.length}`,
            command: input,
            output: (
              <p className="text-theme-4 text-xs">
                Suggestions: <span className="text-theme-6">{matches.join('  ')}</span>
              </p>
            ),
          },
        ]);
      }
    }
  };

  return (
    <section id="terminal" className="section-padding relative overflow-hidden" ref={sectionRef}>
      <div className="absolute inset-0 bg-web opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block text-xs font-display text-theme-5 bg-theme-2 border border-theme-3 px-4 py-1.5 rounded-full uppercase tracking-[0.35em] mb-4">
            Interactive CLI
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-theme-6">
            Developer <span className="text-theme-4">Terminal</span>
          </h2>
          <div className="w-24 h-1 section-divider mx-auto mt-6 rounded-full" />
        </motion.div>

        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl border border-theme-3 bg-theme-2 shadow-xl overflow-hidden cursor-text"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-theme-3 bg-theme-1/80">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="w-3 h-3 rounded-full bg-theme-3 border border-theme-4/40" />
              <span className="w-3 h-3 rounded-full bg-theme-4/70 border border-theme-5/30" />
              <span className="w-3 h-3 rounded-full bg-theme-5/80 border border-theme-6/30" />
            </div>
            <span className="font-mono text-xs sm:text-sm text-theme-5 truncate px-2">
              subhajit@portfolio:~
            </span>
            <span className="text-[10px] font-mono uppercase tracking-wider text-theme-4 hidden sm:inline">
              bash
            </span>
          </div>

          {/* Terminal Body */}
          <div
            ref={scrollContainerRef}
            className="p-4 sm:p-6 font-mono text-xs sm:text-sm bg-theme-1/90 min-h-[320px] max-h-[440px] overflow-y-auto space-y-4 break-words"
          >
            {/* Welcome Message & Suggested Commands */}
            <div className="space-y-2 pb-3 border-b border-theme-3/50">
              <p className="text-theme-6 font-semibold">
                Welcome to my interactive developer terminal!
              </p>
              <p className="text-theme-5">
                Type <span className="text-signature font-semibold">&apos;help&apos;</span> to explore my profile.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1.5">
                <span className="text-[11px] text-theme-4">Try:</span>
                {SUGGESTED_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      executeCommand(cmd);
                    }}
                    className="px-2.5 py-1 rounded-md text-[11px] bg-theme-2 border border-theme-3 text-theme-5 hover:text-signature hover:border-signature transition-colors cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Command Output History */}
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-1.5"
              >
                <div className="flex items-center gap-2 text-theme-6">
                  <span className="text-signature font-semibold flex-shrink-0">subhajit@portfolio:~$</span>
                  <span className="break-all">{entry.command}</span>
                </div>
                <div className="pl-2 sm:pl-4 border-l-2 border-theme-3/70 py-0.5">
                  {entry.output}
                </div>
              </motion.div>
            ))}

            {/* Active Prompt Input */}
            <div className="flex items-center gap-2 pt-1">
              <label
                htmlFor="developer-terminal-input"
                className="text-signature font-semibold flex-shrink-0"
              >
                subhajit@portfolio:~$
              </label>
              <div className="relative flex-1 min-w-0 flex items-center">
                <input
                  id="developer-terminal-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type a command (Tab to autocomplete)..."
                  autoComplete="off"
                  spellCheck={false}
                  aria-label="Developer terminal command input"
                  className="w-full bg-transparent text-theme-6 placeholder-theme-4/60 focus:outline-none font-mono text-xs sm:text-sm pr-3"
                />
                <span
                  aria-hidden="true"
                  className="w-2 h-4 bg-signature blink-dot flex-shrink-0 pointer-events-none"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DeveloperTerminal;
