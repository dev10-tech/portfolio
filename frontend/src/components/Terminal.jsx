import React, { useState, useEffect, useRef } from 'react';
import { X, Terminal as TerminalIcon } from 'lucide-react';

export default function Terminal({ isOpen, onClose, playSound }) {
  const [history, setHistory] = useState([
    { text: 'DEV10_TECH INTERACTIVE CLI INITIALIZED.', type: 'system' },
    { text: 'Type "help" to list available commands.', type: 'info' }
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const runCommand = (cmd) => {
    const query = cmd.trim().toLowerCase();
    let output = [];

    if (query === 'help') {
      output = [
        { text: '> help', type: 'command' },
        { text: 'AVAILABLE PROCEDURES:', type: 'system' },
        { text: '  skills         - List specialized tech stack nodes.', type: 'info' },
        { text: '  projects       - List active portfolio projects.', type: 'info' },
        { text: '  education      - Retrieve academic records.', type: 'info' },
        { text: '  certifications - Display verified certifications.', type: 'info' },
        { text: '  contact        - Read direct developer links.', type: 'info' },
        { text: '  clear          - Flush console buffer.', type: 'info' }
      ];
    } else if (query === 'skills') {
      output = [
        { text: '> skills', type: 'command' },
        { text: 'TECH STACK CHIPS LOADED:', type: 'system' },
        { text: '  LANGUAGES     : Java, C, HTML5, CSS3, JavaScript, Python', type: 'info' },
        { text: '  FRONTEND      : React, Three.js, WebGL, Tailwind CSS', type: 'info' },
        { text: '  BACKEND       : Node.js, Express.js, FastAPI, .NET, Spring Boot', type: 'info' },
        { text: '  DATABASES     : SQL Server, MySQL, PostgreSQL, MongoDB', type: 'info' },
        { text: '  AI/AUTOMATION : Antigravity, n8n, Claude Code, Puppeteer', type: 'info' }
      ];
    } else if (query === 'projects') {
      output = [
        { text: '> projects', type: 'command' },
        { text: 'ACTIVE INTEGRATION METRICS:', type: 'system' },
        { text: '  1. IT Skill Gap & Demand Analysis - Market intelligence dashboard (Live)', type: 'info' },
        { text: '  2. Review Hub - Puppeteer scraper & sentiment dashboard', type: 'info' },
        { text: '  3. QuickRef.Notes - Developer quick reference platform', type: 'info' },
        { text: '  4. IntraNav AI - Indoor 3D blueprint pathfinding app', type: 'info' },
        { text: '  5. Evolve Space - Interactive 3D product showcase', type: 'info' }
      ];
    } else if (query === 'education') {
      output = [
        { text: '> education', type: 'command' },
        { text: 'ACADEMIC PATHWAY:', type: 'system' },
        { text: '  - MCA: Bharati Vidyapeeth Institute of Management & Tech, Mumbai (Pursuing)', type: 'info' },
        { text: '  - B.Sc. Computer Science: University of Mumbai (2021-2024) [CGPA 8.16]', type: 'info' },
        { text: '  - HSC (Science): Bhandup College (2021) [Score 78.83%]', type: 'info' },
        { text: '  - SSC: Navjeevan Vidyamandir (2020) [Score 78.40%]', type: 'info' }
      ];
    } else if (query === 'certifications') {
      output = [
        { text: '> certifications', type: 'command' },
        { text: 'VERIFIED TRAINING CREDENTIALS:', type: 'system' },
        { text: '  - NPTEL: Programming in Java (Elite, 72%) [2026]', type: 'info' },
        { text: '  - Walmart Global Tech (Forage): Advanced Software Engineering [2025]', type: 'info' },
        { text: '  - JPMorgan Chase & Co. (Forage): Quantitative Research [2025]', type: 'info' },
        { text: '  - AWS (Forage): Solutions Architecture Simulation [2025]', type: 'info' },
        { text: '  - Microsoft Learn: Develop Generative AI Apps in Azure [2025]', type: 'info' }
      ];
    } else if (query === 'contact') {
      output = [
        { text: '> contact', type: 'command' },
        { text: 'DIRECT DEVELOPER CHANNELS:', type: 'system' },
        { text: '  - EMAIL: devanicham10@gmail.com', type: 'info' },
        { text: '  - PHONE: +91 9372812969', type: 'info' },
        { text: '  - GITHUB: https://github.com/dev10-tech', type: 'info' },
        { text: '  - LINKEDIN: https://www.linkedin.com/in/devendra-nicham-40931726b', type: 'info' }
      ];
    } else if (query === 'clear') {
      setHistory([]);
      return;
    } else if (query === '') {
      return;
    } else {
      output = [
        { text: `> ${cmd}`, type: 'command' },
        { text: `COMMAND ERROR: Identifier "${cmd}" not recognized. Type "help" for procedures.`, type: 'error' }
      ];
    }

    setHistory((prev) => [...prev, ...output]);
    if (playSound) playSound();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(5, 6, 9, 0.8)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '700px',
          background: 'rgba(15, 18, 25, 0.95)',
          border: '1px solid rgba(82, 229, 255, 0.3)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(82, 229, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          height: '480px'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div
          style={{
            padding: '0.8rem 1.2rem',
            background: 'rgba(255, 255, 255, 0.03)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent-cyan)',
                boxShadow: '0 0 8px var(--accent-cyan)'
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.82rem',
                color: '#ffffff',
                letterSpacing: '0.05em'
              }}
            >
              DEV10_TECH // INTERACTIVE CLI
            </span>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Terminal Body */}
        <div
          ref={bodyRef}
          style={{
            flex: 1,
            padding: '1.2rem',
            overflowY: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            lineHeight: 1.6
          }}
        >
          {history.map((log, idx) => (
            <div
              key={idx}
              style={{
                color:
                  log.type === 'command'
                    ? 'var(--accent-cyan)'
                    : log.type === 'error'
                    ? '#ff5555'
                    : log.type === 'system'
                    ? '#50fa7b'
                    : '#bdc3c7',
                marginBottom: '4px'
              }}
            >
              {log.text}
            </div>
          ))}
        </div>

        {/* Terminal Input Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '0.8rem 1.2rem',
            background: 'rgba(0, 0, 0, 0.4)',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            gap: '0.6rem'
          }}
        >
          <span style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
            visitor@dev10:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'skills', 'projects', 'education'..."
            autoFocus
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#ffffff',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem'
            }}
          />
        </form>
      </div>
    </div>
  );
}
