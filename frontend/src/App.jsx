import React, { useState, useEffect } from 'react';
import CreativeParticles from './components/CreativeParticles';
import ProjectModal from './components/ProjectModal';
import CertificationsCarousel from './components/CertificationsCarousel';
import Terminal from './components/Terminal';
import { playChime } from './utils/audioSynth';
import { 
  ArrowRight, 
  Download, 
  Terminal as TerminalIcon, 
  Mail, 
  Phone, 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Cpu, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  Send, 
  ArrowUpRight,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactStatus, setContactStatus] = useState(null);

  // Custom Cursor state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Track Scroll Progress for 3D Particle Morphing
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? window.scrollY / totalHeight : 0;
      setScrollProgress(progress);
      window.__portfolioScrollProgress = progress;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom Cursor Movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, .project-item, input, textarea, .loadout-card, .cert-card')) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  const triggerSound = (freq = 880) => {
    if (soundEnabled) {
      playChime(freq);
    }
  };

  // 1. Technical Skill Loadout (from Image 1)
  const skillCategories = [
    {
      title: 'Core Languages',
      icon: <Code2 size={20} color="#818cf8" />,
      skills: ['Java', 'C', 'HTML5', 'CSS3', 'PHP']
    },
    {
      title: 'Frontend Engineering',
      icon: <Layout size={20} color="#818cf8" />,
      skills: ['React', 'Tailwind CSS', 'JavaScript', 'Vite', 'Flutter']
    },
    {
      title: 'Backend & API Frameworks',
      icon: <Server size={20} color="#818cf8" />,
      skills: ['Node.js', 'Express.js', 'FastAPI', 'Spring Boot']
    },
    {
      title: 'Databases & Storage',
      icon: <Database size={20} color="#818cf8" />,
      skills: ['SQL Server', 'PostgreSQL', 'MongoDB', 'MySQL']
    },
    {
      title: 'AI & Automation',
      icon: <Cpu size={20} color="#818cf8" />,
      skills: ['Antigravity', 'n8n', 'Puppeteer', 'Python']
    }
  ];

  // 2. Academic Pathway (from Image 3)
  const academicPathway = [
    {
      status: 'PURSUING',
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Bharati Vidyapeeth Institute of Management & Technology, Mumbai',
      description: 'Acquiring advanced methodologies in software architectures, systems design, and database systems.'
    },
    {
      status: '2021 – 2024',
      degree: 'B.Sc. in Computer Science',
      institution: 'University of Mumbai',
      grade: 'Graduated with a CGPA of 8.16/10.0',
      description: 'Covered programming foundations, mathematical modeling, discrete mathematics, and algorithms.'
    },
    {
      status: '2021',
      degree: 'HSC (Science Stream)',
      institution: 'Bhandup College, Mumbai',
      grade: 'Scored 78.83%'
    },
    {
      status: '2020',
      degree: 'SSC',
      institution: 'Navjeevan Vidyamandir, Mumbai',
      grade: 'Scored 78.40%'
    }
  ];

  // 3. Certifications (3D Coverflow Showcase)
  const certifications = [
    {
      issuer: 'NPTEL · IIT Kharagpur',
      title: 'Programming in Java (Elite)',
      details: 'Completed 12-week Elite certification in Programming in Java with a 72% consolidated score.',
      year: '2026',
      image: '/certificates/nptel-java.png'
    },
    {
      issuer: 'Walmart Global Tech · Forage',
      title: 'Advanced Software Engineering',
      details: 'Completed practical tasks in Advanced Data Structures, Software Architecture, Relational Database Design & Data Munging.',
      year: '2025',
      image: '/certificates/walmart-software-eng.png'
    },
    {
      issuer: 'JPMorgan Chase & Co. · Forage',
      title: 'Quantitative Research Simulation',
      details: 'Completed practical tasks in price data analysis, commodity storage contracts, credit risk analysis & FICO bucketing.',
      year: '2025',
      image: '/certificates/jpmorgan-quant.png'
    },
    {
      issuer: 'AWS · Forage',
      title: 'Solutions Architecture Simulation',
      details: 'Completed practical cloud architecture tasks in designing a simple, scalable hosting architecture on AWS.',
      year: '2025',
      image: '/certificates/aws-solutions-arch.png'
    },
    {
      issuer: 'Microsoft Learn',
      title: 'Develop Generative AI Apps in Azure',
      details: 'Completed Microsoft Learn path on building generative AI applications and LLM workflows in Azure.',
      year: '2025',
      image: '/certificates/microsoft-azure-genai.png'
    }
  ];

  // 4. Projects data
  const projects = [
    {
      id: 0,
      num: '01',
      title: 'IT Skill Gap & Demand Analysis',
      subtitle: 'MCA Research & Market Intelligence Dashboard',
      description: 'IT Skill Demand and Skill Gap Analysis Platform that analyzes industry skill demand from real-world job market data and compares it with student skill availability.',
      tech: ['React', 'Vite', 'Data Visualization', 'Python', 'Netlify'],
      liveUrl: 'https://it-skill-gap-analysis.netlify.app',
      features: [
        'Analyzes industry IT skill demand trends from real-world job market datasets',
        'Compares market demand against student skill availability to surface critical skill gaps',
        'Interactive analytics dashboard deployed live on Netlify'
      ]
    },
    {
      id: 1,
      num: '02',
      title: 'Review Hub',
      subtitle: 'Real-Time Scraping & Feedback Engine',
      description: 'Full-stack intelligence platform that searches enterprise companies and extracts real-time reviews from public sources with anti-bot evasion and sentiment aggregation.',
      tech: ['React + Vite', 'Node.js', 'Express.js', 'Puppeteer', 'Python', 'MongoDB'],
      features: [
        'Scraped real-time reviews using Puppeteer with stealth anti-bot bypass',
        'Developed REST APIs for reviews, categories, search, and user authentication'
      ]
    },
    {
      id: 2,
      num: '03',
      title: 'QuickRef.Notes',
      subtitle: 'Developer Architecture & Knowledge Platform',
      description: 'Web-based quick reference platform providing concise and structured information on programming concepts and modern technologies.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      features: [
        'Developed a clean and user-friendly interface for quick access to topics',
        'Organized programming concepts in an easy-to-navigate format to improve learning'
      ]
    },
    {
      id: 3,
      num: '04',
      title: 'IntraNav AI',
      subtitle: 'Indoor 3D Navigation & Pathfinding Mobile App',
      description: 'Mobile application developed for indoor navigation using blueprint-based mapping and route visualization features.',
      tech: ['Flutter', 'Spring Boot', 'MySQL'],
      features: [
        'Developed the mobile application using Flutter for smooth performance',
        'Implemented blueprint-based indoor navigation system inside buildings',
        'Added animated route visualization, search functionality, and saved locations'
      ]
    },
    {
      id: 4,
      num: '05',
      title: 'Evolve Space Web Application',
      subtitle: '3D Interactive Product & Web Architecture',
      description: 'Web application focused on product display and smooth user interaction experience with database integration.',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
      features: [
        'Designed and developed the frontend using HTML, CSS, and JavaScript',
        'Implemented backend functionality using PHP with SQL database integration'
      ]
    }
  ];

  // Handle Contact Form Submit (from Image 4)
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;

    setContactStatus('sending');
    triggerSound(950);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm)
      });
      if (response.ok) {
        setContactStatus('success');
        setContactForm({ name: '', email: '', message: '' });
        triggerSound(1200);
      } else {
        setContactStatus('error');
      }
    } catch (err) {
      // Direct mailto fallback
      window.location.href = `mailto:devanicham10@gmail.com?subject=Contact from ${contactForm.name}&body=${contactForm.message}`;
      setContactStatus('success');
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background 3D Three.js Particles (Daniel Ingrassia inspired) */}
      <CreativeParticles scrollProgress={scrollProgress} activeSection={activeSection} />

      {/* Film Grain Texture */}
      <div className="grain-overlay" />

      {/* Custom Sleek Cursor Dot */}
      <div
        className="custom-cursor"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          width: cursorHovered ? '42px' : '24px',
          height: cursorHovered ? '42px' : '24px',
          borderColor: cursorHovered ? 'var(--accent-purple)' : 'rgba(129, 140, 248, 0.4)',
          backgroundColor: cursorHovered ? 'rgba(168, 85, 247, 0.08)' : 'transparent'
        }}
      />
      <div
        className="custom-cursor-dot"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`,
          opacity: cursorHovered ? 0 : 1
        }}
      />

      {/* Top Navigation */}
      <header className="nav-container">
        <a 
          href="#hero" 
          className="nav-logo"
          onClick={() => triggerSound(750)}
        >
          <span style={{ color: '#818cf8' }}>⬡</span>
          <span>Devendra Nicham</span>
        </a>

        <nav>
          <ul className="nav-links">
            <li>
              <a href="#skills" className="nav-link" onClick={() => triggerSound(600)}>
                Skills
              </a>
            </li>
            <li>
              <a href="#pathway" className="nav-link" onClick={() => triggerSound(660)}>
                Academic & Certifications
              </a>
            </li>
            <li>
              <a href="#projects" className="nav-link" onClick={() => triggerSound(720)}>
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" className="nav-link" onClick={() => triggerSound(780)}>
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Terminal Console Trigger */}
          <button
            className="action-btn"
            onClick={() => {
              setIsTerminalOpen(true);
            }}
            aria-label="Open Terminal Console"
          >
            <TerminalIcon size={16} />
            <span className="hidden sm:inline">Console</span>
          </button>

          {/* Mobile Navigation Toggle */}
          <button 
            className="mobile-nav-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-menu-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#skills" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
          Skills
        </a>
        <a href="#pathway" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
          Academic & Certifications
        </a>
        <a href="#projects" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
          Projects
        </a>
        <a href="#contact" className="mobile-nav-link" onClick={() => setIsMobileMenuOpen(false)}>
          Contact
        </a>
      </div>

      {/* HERO SECTION */}
      <section id="hero" className="hero-section" style={{ minHeight: '92vh', paddingTop: '10rem', paddingBottom: '6rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div 
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            gap: '3.5rem', 
            width: '100%', 
            maxWidth: '1380px', 
            margin: '0 auto' 
          }}
        >
          {/* Left Column: Greeting & Name */}
          <div>
            <div 
              className="status-indicator" 
              style={{ 
                marginBottom: '1.8rem',
                background: 'rgba(99, 102, 241, 0.08)',
                borderColor: 'rgba(99, 102, 241, 0.25)',
                color: '#818cf8'
              }}
            >
              <span 
                className="status-dot" 
                style={{ background: '#10b981', boxShadow: '0 0 8px #10b981' }}
              />
              <span style={{ letterSpacing: '0.06em', fontSize: '0.8rem', fontWeight: 600 }}>
                AVAILABLE FOR INTERNSHIPS & PROJECTS
              </span>
            </div>

            <h1 
              style={{ 
                fontFamily: 'var(--font-sans)', 
                fontSize: 'clamp(3rem, 6.8vw, 5.5rem)', 
                fontWeight: 800, 
                lineHeight: 1.05, 
                color: '#ffffff',
                letterSpacing: '-0.025em'
              }}
            >
              Hello, I’m<br />
              <span className="hero-gradient-name">Devendra Nicham</span>
            </h1>
          </div>

          {/* Right Column: Title, Description & Action Buttons (Fills Right Side) */}
          <div 
            style={{ 
              maxWidth: '560px', 
              marginLeft: 'auto',
              background: 'rgba(13, 17, 27, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              borderRadius: '24px',
              padding: '2.5rem',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)'
            }}
          >
            <h2 
              style={{ 
                fontFamily: 'var(--font-sans)', 
                fontSize: 'clamp(1.6rem, 2.6vw, 2.3rem)', 
                fontWeight: 700, 
                color: '#ffffff', 
                letterSpacing: '-0.015em',
                marginBottom: '1rem'
              }}
            >
              Full Stack Software Developer
            </h2>

            <p 
              style={{ 
                fontSize: 'clamp(1.02rem, 1.35vw, 1.18rem)', 
                color: '#94a3b8', 
                lineHeight: 1.65, 
                fontWeight: 400,
                marginBottom: '2rem'
              }}
            >
              I craft responsive web applications and backend systems using Java, Node.js, React, and MongoDB. I focus on creating fast, reliable, and clean solutions for real-world problems.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
              <a 
                href="#projects" 
                className="btn-gradient"
                onClick={() => triggerSound(900)}
              >
                <span>View Projects</span>
                <ArrowRight size={18} />
              </a>
              <a 
                href="/resume.pdf" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-outline"
                onClick={() => triggerSound(800)}
              >
                <span>Download Resume</span>
                <Download size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILL LOADOUT (Image 1 exact content) */}
      <section id="skills" className="section-wrap">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 4rem auto' }}>
            <h2 
              style={{ 
                fontFamily: 'var(--font-sans)', 
                fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)', 
                fontWeight: 800, 
                color: '#ffffff',
                letterSpacing: '-0.02em'
              }}
            >
              Technical Skill Loadout
            </h2>
            <p 
              style={{ 
                color: '#94a3b8', 
                fontSize: '1.1rem', 
                lineHeight: 1.6, 
                marginTop: '0.8rem',
                fontWeight: 400
              }}
            >
              A categorized collection of programming languages, libraries, framework components, and tools in my technology stack.
            </p>
          </div>

          {/* Loadout Cards Grid */}
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
              gap: '1.8rem' 
            }}
          >
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="loadout-card">
                <div className="loadout-title">
                  {cat.icon}
                  <span>{cat.title}</span>
                </div>
                <div className="loadout-pills">
                  {cat.skills.map((s, i) => (
                    <span 
                      key={i} 
                      className="loadout-pill"
                      onMouseEnter={() => triggerSound(1000 + i * 40)}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMIC PATHWAY & CERTIFICATIONS */}
      <section id="pathway" className="section-wrap">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          {/* Academic Pathway */}
          <div style={{ maxWidth: '900px', margin: '0 auto 5.5rem auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2.5rem' }}>
              <GraduationCap size={28} color="#818cf8" />
              <h3 
                style={{ 
                  fontFamily: 'var(--font-sans)', 
                  fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', 
                  fontWeight: 700, 
                  color: '#ffffff' 
                }}
              >
                Academic Pathway
              </h3>
            </div>

            <div className="timeline-track">
              {academicPathway.map((item, idx) => (
                <div key={idx} className="timeline-item">
                  <span className="timeline-dot" />
                  <div>
                    <span 
                      style={{ 
                        fontFamily: 'var(--font-mono)', 
                        fontSize: '0.78rem', 
                        fontWeight: 700, 
                        color: '#818cf8', 
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        display: 'block',
                        marginBottom: '0.3rem'
                      }}
                    >
                      {item.status}
                    </span>
                    <h4 
                      style={{ 
                        fontFamily: 'var(--font-sans)', 
                        fontSize: '1.25rem', 
                        fontWeight: 700, 
                        color: '#f8fafc',
                        marginBottom: '0.35rem'
                      }}
                    >
                      {item.degree}
                    </h4>
                    <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: 400 }}>
                      {item.institution}
                    </p>
                    {item.grade && (
                      <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.4rem', fontWeight: 500 }}>
                        {item.grade}
                      </p>
                    )}
                    {item.description && (
                      <p style={{ color: '#64748b', fontSize: '0.88rem', lineHeight: 1.5 }}>
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications 3D Coverflow Section */}
          <div id="certifications">
            <div style={{ marginBottom: '2.5rem' }}>
              <span className="section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Award size={14} color="#818cf8" />
                VERIFIED CREDENTIALS
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  marginTop: '0.4rem'
                }}
              >
                Certifications.
              </h3>
            </div>

            <CertificationsCarousel
              certifications={certifications}
              playSound={triggerSound}
            />
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section-wrap">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem' }}>
            <div>
              <span className="section-label">SELECTED WORKS</span>
              <h2 className="section-heading">Featured Projects</h2>
            </div>
            <p style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>
              Click to view case studies & architecture
            </p>
          </div>

          <div>
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="project-item"
                onClick={() => {
                  triggerSound(820);
                  setSelectedProject(proj);
                }}
              >
                <span className="project-num">{proj.num}</span>
                <div>
                  <h3 className="project-title">{proj.title}</h3>
                  <span style={{ color: '#64748b', fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>
                    {proj.subtitle}
                  </span>
                </div>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tags">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="project-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-cta" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        triggerSound(950);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.35rem 0.8rem',
                        borderRadius: '9999px',
                        background: 'rgba(99, 102, 241, 0.18)',
                        border: '1px solid rgba(129, 140, 248, 0.45)',
                        color: '#c7d2fe',
                        fontSize: '0.78rem',
                        fontFamily: 'var(--font-mono)',
                        textDecoration: 'none'
                      }}
                    >
                      <span>Live</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <span>Explore</span>
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ESTABLISH LINK / CONTACT SECTION (Image 4 exact content) */}
      <section id="contact" className="contact-section">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div 
            style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
              gap: '3rem',
              alignItems: 'start'
            }}
          >
            {/* Left: Establish Link Info */}
            <div>
              <h2 
                style={{ 
                  fontFamily: 'var(--font-sans)', 
                  fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', 
                  fontWeight: 800, 
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  marginBottom: '1rem'
                }}
              >
                Establish Link
              </h2>
              <p 
                style={{ 
                  color: '#94a3b8', 
                  fontSize: '1.1rem', 
                  lineHeight: 1.6, 
                  marginBottom: '2.5rem',
                  maxWidth: '520px'
                }}
              >
                If you would like to connect for developer positions, project collaborations, or general technical questions, feel free to send a signal.
              </p>

              {/* Email Card */}
              <div className="link-info-card">
                <span 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '0.78rem', 
                    color: '#64748b', 
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.4rem'
                  }}
                >
                  <Mail size={14} color="#818cf8" />
                  EMAIL ADDRESS
                </span>
                <a 
                  href="mailto:devanicham10@gmail.com" 
                  style={{ 
                    color: '#f8fafc', 
                    fontSize: '1.2rem', 
                    fontWeight: 600, 
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  devanicham10@gmail.com
                </a>
              </div>

              {/* Phone Card */}
              <div className="link-info-card">
                <span 
                  style={{ 
                    fontFamily: 'var(--font-mono)', 
                    fontSize: '0.78rem', 
                    color: '#64748b', 
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.4rem'
                  }}
                >
                  <Phone size={14} color="#818cf8" />
                  PHONE CONTACT
                </span>
                <a 
                  href="tel:+919372812969" 
                  style={{ 
                    color: '#f8fafc', 
                    fontSize: '1.2rem', 
                    fontWeight: 600, 
                    textDecoration: 'none',
                    display: 'inline-block'
                  }}
                >
                  +91 9372812969
                </a>
              </div>

              {/* Social Buttons */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.5rem' }}>
                <a 
                  href="https://www.linkedin.com/in/devendra-nicham-40931726b" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ justifyContent: 'center' }}
                  onClick={() => triggerSound(800)}
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={16} />
                </a>
                <a 
                  href="https://github.com/dev10-tech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ justifyContent: 'center' }}
                  onClick={() => triggerSound(850)}
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            {/* Right: Send Direct Message Card */}
            <div 
              style={{ 
                background: 'rgba(13, 17, 27, 0.85)', 
                border: '1px solid rgba(255, 255, 255, 0.08)', 
                borderRadius: '24px', 
                padding: '2.5rem',
                backdropFilter: 'blur(16px)'
              }}
            >
              <h3 
                style={{ 
                  fontFamily: 'var(--font-sans)', 
                  fontSize: '1.5rem', 
                  fontWeight: 700, 
                  color: '#ffffff', 
                  marginBottom: '1.8rem' 
                }}
              >
                Send Direct Message
              </h3>

              <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                <div>
                  <label 
                    style={{ 
                      fontFamily: 'var(--font-mono)', 
                      fontSize: '0.75rem', 
                      color: '#64748b', 
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.5rem'
                    }}
                  >
                    YOUR NAME
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.95rem 1.2rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label 
                    style={{ 
                      fontFamily: 'var(--font-mono)', 
                      fontSize: '0.75rem', 
                      color: '#64748b', 
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.5rem'
                    }}
                  >
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.95rem 1.2rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div>
                  <label 
                    style={{ 
                      fontFamily: 'var(--font-mono)', 
                      fontSize: '0.75rem', 
                      color: '#64748b', 
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.5rem'
                    }}
                  >
                    MESSAGE CONTENT
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.95rem 1.2rem',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      color: '#ffffff',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="btn-gradient"
                    style={{ padding: '0.9rem 2.2rem' }}
                  >
                    <span>{contactStatus === 'sending' ? 'Transmitting...' : 'Transmit Message'}</span>
                    <Send size={16} />
                  </button>
                </div>

                {contactStatus === 'success' && (
                  <p style={{ color: '#10b981', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                    ✓ Signal recorded. Devendra will contact you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Footer Bar */}
          <footer className="footer-bar" style={{ marginTop: '8rem' }}>
            <div>
              <span>Devendra Nicham — © 2026. All rights reserved.</span>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>
                Full Stack Software Developer • Interactive 3D WebGL
              </span>
            </div>
          </footer>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          playSound={() => triggerSound(500)}
        />
      )}

      {/* Interactive Terminal Console */}
      <Terminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        playSound={() => triggerSound(450)}
      />
    </div>
  );
}
