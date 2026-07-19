import React, { useState, useEffect } from 'react';
import RobotCore from './components/RobotCore';
import Terminal from './components/Terminal';
import { Volume2, VolumeX, Terminal as TerminalIcon, Download, ArrowRight, ArrowLeft, FolderGit, ChevronRight, Code2, Layout, Server, Database, Cpu, GraduationCap, Award, Mail, Phone, Send, ShieldCheck, Check, ExternalLink } from 'lucide-react';

// Project Data Module Store
const projectData = [
  {
    id: 1,
    title: "QuickRef.Notes",
    shortDesc: "Quick reference educational portal.",
    description: "Web-based quick reference platform providing concise and structured information on programming concepts and technologies. Designed to serve as an optimized cheat-sheet loadout for developers.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Developed a clean and user-friendly interface for quick access to important topics",
      "Organized programming concepts in an easy-to-navigate format to improve learning efficiency",
      "Built the application using React, Node.js, Express.js, and MongoDB"
    ],
    demoUrl: "#",
    codeUrl: "https://github.com/dev10-tech"
  },
  {
    id: 2,
    title: "Review Hub",
    shortDesc: "Anti-bot Puppeteer reviews scraper.",
    description: "Website for searching companies and displaying reviews scraped from public sources. Fully fitted with headless bypass mechanisms to handle complex dynamic pages.",
    tech: ["React", "Node.js", "Puppeteer", "MongoDB", "Python"],
    features: [
      "Scraped real-time reviews using Puppeteer with stealth anti-bot bypass",
      "Developed REST APIs for reviews, categories, search, and user authentication",
      "Built the platform using React + Vite, Node.js, Express.js, MongoDB, Puppeteer, and Python"
    ],
    demoUrl: "#",
    codeUrl: "https://github.com/dev10-tech"
  },
  {
    id: 3,
    title: "IntraNav AI",
    shortDesc: "Indoor navigation mapping blueprint.",
    description: "Mobile application developed for indoor navigation using blueprint-based mapping and route visualization features. Fully scalable blueprint solver.",
    tech: ["Flutter", "Spring Boot", "MySQL"],
    features: [
      "Developed the mobile application using Flutter for smooth and responsive performance",
      "Implemented blueprint-based indoor navigation system for navigation inside buildings",
      "Added animated route visualization, search functionality, and saved locations for enhanced user experience"
    ],
    demoUrl: "#",
    codeUrl: "https://github.com/dev10-tech"
  },
  {
    id: 4,
    title: "Evolve Space",
    shortDesc: "Product showcasing catalog.",
    description: "Web application focused on product display and smooth user interaction experience. Beautiful minimalist visual layout.",
    tech: ["HTML5", "CSS3", "JavaScript", "PHP", "SQL"],
    features: [
      "Designed and developed the frontend using HTML, CSS, and JavaScript",
      "Implemented backend functionality using PHP with SQL database integration",
      "Created responsive UI features for product display and enhanced user experience"
    ],
    demoUrl: "#",
    codeUrl: "https://github.com/dev10-tech"
  }
];

// Web Audio Synthesizer sound generator
let synthBlocked = false;
const playSoftAudio = (type) => {
  if (synthBlocked || (typeof navigator !== 'undefined' && navigator.webdriver)) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === 'hover') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(350, ctx.currentTime);
      gain.gain.setValueAtTime(0.002, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.02);
      osc.start();
      osc.stop(ctx.currentTime + 0.02);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.setValueAtTime(660, ctx.currentTime + 0.06);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } else if (type === 'overload') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(250, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.4);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'beep') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    }
  } catch (e) {
    // Audio Context block
  }
};

export default function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [bootProgress, setBootProgress] = useState(0);
  
  // Console & Sound settings
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [theme, setTheme] = useState('indigo'); // indigo, cyan, sunset
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  // Boot sequence simulation
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 20) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setIsBooted(true), 400);
      }
      setBootProgress(progress);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (page) => {
    playSoftAudio('click');
    setCurrentPage(page);
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleProjectSelect = (project) => {
    playSoftAudio('success');
    setSelectedProject(project);
    setCurrentPage('project-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMute = () => {
    synthBlocked = !synthBlocked;
    setIsMuted(synthBlocked);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    playSoftAudio('success');
    setFormStatus('Sending message...');
    setTimeout(() => {
      setFormStatus('Thank you! Message transmitted successfully.');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormStatus(''), 4000);
    }, 1200);
  };

  const handleConsoleAlert = (msg) => {
    // console commands handler trigger
  };

  if (!isBooted) {
    return (
      <div className="boot-screen">
        <div className="boot-loader">
          <h3 style={{ color: '#fff', fontSize: '1.25rem', letterSpacing: '2px', fontWeight: 600 }}>
            DEVENDRA NICHAM
          </h3>
          <div style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
            Loading Digital Experience...
          </div>
          <div className="boot-bar">
            <div className="boot-fill" style={{ width: `${bootProgress}%` }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Header Navigation */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(3, 7, 18, 0.75)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--panel-border)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Logo */}
          <div onClick={() => handleNav('home')} style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
            <span className="status-dot"></span>
            <span style={{
              fontFamily: 'Space Grotesk',
              fontSize: '1.2rem',
              fontWeight: 800,
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Devendra.N
            </span>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
            <span className={`nav-item ${currentPage === 'home' ? 'active' : ''}`} onClick={() => handleNav('home')}>Home</span>
            <span className={`nav-item ${currentPage === 'projects' || currentPage === 'project-detail' ? 'active' : ''}`} onClick={() => handleNav('projects')}>Projects</span>
            <span className={`nav-item ${currentPage === 'skills' ? 'active' : ''}`} onClick={() => handleNav('skills')}>Skills</span>
            <span className={`nav-item ${currentPage === 'timeline' ? 'active' : ''}`} onClick={() => handleNav('timeline')}>Resume</span>
            <span className={`nav-item ${currentPage === 'contact' ? 'active' : ''}`} onClick={() => handleNav('contact')}>Contact</span>
          </nav>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {/* Color Palette Toggle */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <span className={`theme-circle ${theme === 'indigo' ? 'active' : ''}`} style={{ backgroundColor: '#6366f1' }} onClick={() => { playSoftAudio('click'); setTheme('indigo'); document.body.className='theme-indigo'; }}></span>
              <span className={`theme-circle ${theme === 'cyan' ? 'active' : ''}`} style={{ backgroundColor: '#06b6d4' }} onClick={() => { playSoftAudio('click'); setTheme('cyan'); document.body.className='theme-cyan'; }}></span>
              <span className={`theme-circle ${theme === 'sunset' ? 'active' : ''}`} style={{ backgroundColor: '#f97316' }} onClick={() => { playSoftAudio('click'); setTheme('sunset'); document.body.className='theme-sunset'; }}></span>
            </div>

            <button onClick={toggleMute} style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}>
              {isMuted ? <VolumeX style={{ width: '18px', height: '18px' }} /> : <Volume2 style={{ width: '18px', height: '18px' }} />}
            </button>
            
            <button className="btn-primary" onClick={() => setConsoleOpen(true)} style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
              <TerminalIcon style={{ width: '14px', height: '14px' }} />
              CONSOLE
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Sections */}
      <main style={{ flex: 1, maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '40px 24px' }}>
        
        {/* 1. HOME VIEW */}
        {currentPage === 'home' && (
          <div className="page-transition" style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center', minHeight: '70vh' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.15)', borderRadius: '30px', marginBottom: '24px' }}>
                <span className="status-dot"></span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary-accent)', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>Available for Internships & Projects</span>
              </div>
              <h1 style={{ fontSize: '3.5rem', lineHeight: '1.15', marginBottom: '16px' }}>
                Hello, I'm <br />
                <span style={{
                  background: 'var(--accent-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>Devendra Nicham</span>
              </h1>
              <h3 style={{ color: 'var(--text-secondary)', fontSize: '1.4rem', fontWeight: 500, marginBottom: '24px' }}>
                Full Stack Software Developer
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '32px', maxWidth: '600px' }}>
                I craft responsive web applications and backend systems using Java, Node.js, React, and MongoDB. I focus on creating fast, reliable, and clean solutions for real-world problems.
              </p>
              <div style={{ display: 'flex', gap: '16px' }}>
                <button className="btn-primary" onClick={() => handleNav('projects')}>
                  View Projects
                  <ArrowRight style={{ width: '16px', height: '16px' }} />
                </button>
                <a href="/resume.pdf" download="Devendra_Nicham_Resume.pdf" className="btn-outline">
                  Download Resume
                  <Download style={{ width: '16px', height: '16px' }} />
                </a>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <RobotCore theme={theme} />
            </div>
          </div>
        )}

        {/* 2. PROJECTS VIEW */}
        {currentPage === 'projects' && (
          <div className="page-transition">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '12px' }}>Integrated System Modules</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                An overview of core software products and blueprints I have developed. Click on any project card to view complete specifications.
              </p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
              {projectData.map((project) => (
                <div 
                  key={project.id} 
                  className="glass-card glass-card-hover project-card"
                  onClick={() => handleProjectSelect(project)}
                  onMouseEnter={() => playSoftAudio('hover')}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(99, 102, 241, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-accent)' }}>
                        <FolderGit style={{ width: '20px', height: '20px' }} />
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>0{project.id}</span>
                    </div>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--text-primary)' }}>{project.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.5', marginBottom: '20px' }}>
                      {project.shortDesc}
                    </p>
                  </div>
                  <div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '16px' }}>
                      {project.tech.map((t, idx) => (
                        <span key={idx} className="tech-tag">{t.toUpperCase()}</span>
                      ))}
                    </div>
                    <div style={{ color: 'var(--primary-accent)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      Explore Details
                      <ChevronRight style={{ width: '14px', height: '14px' }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. PROJECT DETAIL DEDICATED VIEW */}
        {currentPage === 'project-detail' && selectedProject && (
          <div className="page-transition">
            <button className="btn-outline" onClick={() => handleNav('projects')} style={{ marginBottom: '32px', padding: '8px 16px', fontSize: '0.85rem' }}>
              <ArrowLeft style={{ width: '14px', height: '14px' }} />
              Back to Projects
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{selectedProject.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>{selectedProject.shortDesc}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {selectedProject.tech.map((t, idx) => (
                  <span key={idx} className="tech-tag" style={{ fontSize: '0.85rem', padding: '6px 12px' }}>{t.toUpperCase()}</span>
                ))}
              </div>
            </div>

            <div className="detail-grid">
              {/* Detailed Description Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="glass-card" style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '10px' }}>
                    Project Specifications
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.98rem' }}>
                    {selectedProject.description}
                  </p>
                </div>

                <div className="glass-card" style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '10px' }}>
                    Core Features & Outcomes
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.5' }}>
                        <Check style={{ width: '16px', height: '16px', color: 'var(--primary-accent)', marginTop: '3px', flexShrink: 0 }} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Specifications & Links Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div className="glass-card" style={{ padding: '28px' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Project Information</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.9rem' }}>
                    <div>
                      <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Role</div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Lead Software Engineer</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Development Duration</div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>2-3 Months</div>
                    </div>
                    <div>
                      <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Repository Type</div>
                      <div style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Open Source / GitHub</div>
                    </div>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '28px', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Interactive Links</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <a href={selectedProject.codeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ justifyContent: 'center' }}>
                      <FolderGit style={{ width: '16px', height: '16px' }} />
                      View Source Code
                    </a>
                    <button className="btn-outline" onClick={() => alert('Launching local prototype mockup... Link synced.')} style={{ justifyContent: 'center' }}>
                      <ExternalLink style={{ width: '16px', height: '16px' }} />
                      Launch Live Demo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. SKILLS VIEW */}
        {currentPage === 'skills' && (
          <div className="page-transition">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '12px' }}>Technical Skill Loadout</h2>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                A categorized collection of programming languages, libraries, framework components, and tools in my technology stack.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
              {/* Languages */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-accent)' }}>
                  <Code2 style={{ width: '20px', height: '20px' }} />
                  Core Languages
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Java', 'C', 'HTML5', 'CSS3', 'PHP'].map((s, idx) => (
                    <div key={idx} className="skill-badge" onMouseEnter={() => playSoftAudio('hover')}>{s}</div>
                  ))}
                </div>
              </div>

              {/* Frontend */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-accent)' }}>
                  <Layout style={{ width: '20px', height: '20px' }} />
                  Frontend Engineering
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['React', 'Tailwind CSS', 'JavaScript', 'Vite', 'Flutter'].map((s, idx) => (
                    <div key={idx} className="skill-badge" onMouseEnter={() => playSoftAudio('hover')}>{s}</div>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-accent)' }}>
                  <Server style={{ width: '20px', height: '20px' }} />
                  Backend & API Frameworks
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Node.js', 'Express.js', 'FastAPI', 'Spring Boot'].map((s, idx) => (
                    <div key={idx} className="skill-badge" onMouseEnter={() => playSoftAudio('hover')}>{s}</div>
                  ))}
                </div>
              </div>

              {/* Databases */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-accent)' }}>
                  <Database style={{ width: '20px', height: '20px' }} />
                  Databases & Storage
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL'].map((s, idx) => (
                    <div key={idx} className="skill-badge" onMouseEnter={() => playSoftAudio('hover')}>{s}</div>
                  ))}
                </div>
              </div>

              {/* AI & Automation */}
              <div className="glass-card" style={{ padding: '28px' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary-accent)' }}>
                  <Cpu style={{ width: '20px', height: '20px' }} />
                  AI & Automation
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {['Antigravity', 'n8n', 'Puppeteer', 'Python'].map((s, idx) => (
                    <div key={idx} className="skill-badge" onMouseEnter={() => playSoftAudio('hover')}>{s}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. TIMELINE VIEW */}
        {currentPage === 'timeline' && (
          <div className="page-transition" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '40px' }}>
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <GraduationCap style={{ width: '26px', height: '26px', color: 'var(--primary-accent)' }} />
                Academic Pathway
              </h2>
              <div className="timeline-container">
                <div className="timeline-item">
                  <div className="timeline-node"></div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--primary-accent)', fontWeight: 600 }}>PURSUING</span>
                  <h3 style={{ fontSize: '1.15rem', marginTop: '4px', marginBottom: '6px' }}>Master of Computer Applications (MCA)</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, marginBottom: '6px' }}>Bharati Vidyapeeth Institute of Management & Technology, Mumbai</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Acquiring advanced methodologies in software architectures, systems design, and database systems.</p>
                </div>

                <div className="timeline-item">
                  <div className="timeline-node"></div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>2021 - 2024</span>
                  <h3 style={{ fontSize: '1.15rem', marginTop: '4px', marginBottom: '6px' }}>B.Sc. in Computer Science</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500, marginBottom: '6px' }}>University of Mumbai</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '4px' }}>Graduated with a CGPA of 8.16/10.0</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Covered programming foundations, mathematical modeling, discrete mathematics, and algorithms.</p>
                </div>

                <div className="timeline-item">
                  <div className="timeline-node"></div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>2021</span>
                  <h3 style={{ fontSize: '1.15rem', marginTop: '4px', marginBottom: '6px' }}>HSC (Science Stream)</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>Bhandup College, Mumbai</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Scored 78.83%</p>
                </div>

                <div className="timeline-item" style={{ marginBottom: 0 }}>
                  <div className="timeline-node"></div>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>2020</span>
                  <h3 style={{ fontSize: '1.15rem', marginTop: '4px', marginBottom: '6px' }}>SSC</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 500 }}>Navjeevan Vidyamandir, Mumbai</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Scored 78.40%</p>
                </div>
              </div>
            </div>

            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Award style={{ width: '26px', height: '26px', color: 'var(--primary-accent)' }} />
                Certifications
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {[
                  { title: 'NPTEL Java Programming Certification', desc: '12-Week rigorous computer programming course by IIT.' },
                  { title: 'NPTEL Cloud Computing course', desc: '12-Week certification covering distributed architectures and deployment strategies.' },
                  { title: 'Cisco Networking Academy: Python Essentials 1', desc: 'Covered algorithms, syntax structure, and Python basics.' },
                  { title: 'Microsoft Learn: Generative AI in Azure', desc: 'Understanding LLM architectures, neural connections, and custom training sets.' },
                  { title: 'Forage Solutions Architecture Simulation', desc: 'Simulated professional cloud deployment tasks.' },
                  { title: 'Forage Advanced Software Engineering Simulation', desc: 'Fitted industry design models and agile paradigms.' }
                ].map((cert, idx) => (
                  <div key={idx} className="glass-card" style={{ padding: '20px' }}>
                    <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck style={{ width: '18px', height: '18px', color: 'var(--primary-accent)', flexShrink: 0 }} />
                      {cert.title}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: '1.4' }}>{cert.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 6. CONTACT VIEW */}
        {currentPage === 'contact' && (
          <div className="page-transition" style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '40px' }}>
            <div>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '16px' }}>Establish Link</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '32px' }}>
                If you would like to connect for developer positions, project collaborations, or general technical questions, feel free to send a signal.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="glass-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: 'var(--primary-accent)' }}><Mail style={{ width: '22px', height: '22px' }} /></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>EMAIL ADDRESS</div>
                    <a href="mailto:devanicham10@gmail.com" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.95rem' }}>devanicham10@gmail.com</a>
                  </div>
                </div>

                <div className="glass-card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: 'var(--primary-accent)' }}><Phone style={{ width: '22px', height: '22px' }} /></div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PHONE CONTACT</div>
                    <a href="tel:+919372812969" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500, fontSize: '0.95rem' }}>+91 9372812969</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href="https://linkedin.com/in/devendra-nicham-40931726b" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                    <ExternalLink style={{ width: '16px', height: '16px' }} />
                    LinkedIn
                  </a>
                  <a href="https://github.com/dev10-tech" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                    <FolderGit style={{ width: '16px', height: '16px' }} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Send Direct Message</h3>
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>YOUR NAME</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--panel-border)',
                      color: '#fff',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      outline: 'none',
                      fontFamily: 'inherit',
                      transition: 'border-color 0.2s'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--panel-border)',
                      color: '#fff',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      outline: 'none',
                      fontFamily: 'inherit',
                      transition: 'border-color 0.2s'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600 }}>MESSAGE CONTENT</label>
                  <textarea 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    rows="4"
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--panel-border)',
                      color: '#fff',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      fontSize: '0.9rem',
                      outline: 'none',
                      fontFamily: 'inherit',
                      resize: 'none',
                      transition: 'border-color 0.2s'
                    }}
                  ></textarea>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--primary-accent)', fontWeight: 500 }}>
                    {formStatus}
                  </span>
                  <button type="submit" className="btn-primary">
                    Transmit Message
                    <Send style={{ width: '14px', height: '14px' }} />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        background: 'rgba(3, 7, 18, 0.9)',
        borderTop: '1px solid var(--panel-border)',
        padding: '24px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '0.82rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            &copy; {new Date().getFullYear()} Devendra Nicham. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="https://github.com/dev10-tech" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>GitHub</a>
            <a href="https://linkedin.com/in/devendra-nicham-40931726b" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>LinkedIn</a>
            <span onClick={() => setConsoleOpen(true)} style={{ color: 'var(--primary-accent)', textDecoration: 'none', cursor: 'pointer', fontWeight: 600 }}>Developer Console</span>
          </div>
        </div>
      </footer>

      {/* Collapsible Console Drawer */}
      <Terminal isOpen={consoleOpen} onClose={() => setConsoleOpen(false)} onAlert={handleConsoleAlert} playSound={playSoftAudio} />
    </div>
  );
}
