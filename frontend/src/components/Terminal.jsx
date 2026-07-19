import React, { useState, useEffect, useRef } from 'react';

export default function Terminal({ isOpen, onClose, onAlert, playSound }) {
  const [history, setHistory] = useState([
    { text: 'DEV10_TECH INTERACTIVE CONSOLE INITIALIZED.', type: 'system' },
    { text: 'Type "help" to list available procedures.', type: 'info' }
  ]);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const runCommand = (cmd) => {
    const query = cmd.trim().toLowerCase();
    let output = [];

    if (query === 'help') {
      output = [
        { text: '> help', type: 'command' },
        { text: 'AVAILABLE PROCEDURES:', type: 'system' },
        { text: '  skills         - List specialized tech stack nodes.', type: 'info' },
        { text: '  projects       - List current workspace active project metrics.', type: 'info' },
        { text: '  education      - Retrieve academic records.', type: 'info' },
        { text: '  certifications - Display list of completed courses & trainings.', type: 'info' },
        { text: '  contact        - Read developer direct links.', type: 'info' },
        { text: '  clear          - Flush console buffer.', type: 'info' }
      ];
    } else if (query === 'skills') {
      output = [
        { text: '> skills', type: 'command' },
        { text: 'TECH STACK CHIPS LOADED:', type: 'system' },
        { text: '  LANGUAGES     : Java, C, HTML5, CSS3', type: 'info' },
        { text: '  FRONTEND      : React, Tailwind CSS', type: 'info' },
        { text: '  BACKEND       : Express.js, FastAPI, .NET, PHP, Spring Boot', type: 'info' },
        { text: '  DATABASES     : SQL Server, MySQL, PostgreSQL, MongoDB', type: 'info' },
        { text: '  AI/AUTOMATION : Antigravity, n8n, Claude Code', type: 'info' }
      ];
    } else if (query === 'projects') {
      output = [
        { text: '> projects', type: 'command' },
        { text: 'ACTIVE INTEGRATION METRICS:', type: 'system' },
        { text: '  1. QuickRef.Notes - Educational portal (React/Node/Express/Mongo)', type: 'info' },
        { text: '  2. Review Hub - Puppeteer scraper dashboard (Vite/Node/Puppeteer/Mongo/Python)', type: 'info' },
        { text: '  3. IntraNav AI - Indoor routing app (Flutter/Spring Boot/MySQL)', type: 'info' },
        { text: '  4. Evolve Space - Visual showcasing catalog (HTML/CSS/JS/PHP/SQL)', type: 'info' }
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
        { text: '  - NPTEL Java programming certification (12-Weeks)', type: 'info' },
        { text: '  - NPTEL Cloud Computing course (12-Weeks)', type: 'info' },
        { text: '  - Cisco Networking Academy: Python Essentials 1', type: 'info' },
        { text: '  - Microsoft Learn: Generative AI in Azure', type: 'info' },
        { text: '  - Forage: Solutions Architecture Simulation', type: 'info' },
        { text: '  - Forage: Advanced Software Engineering Simulation', type: 'info' }
      ];
    } else if (query === 'contact') {
      output = [
        { text: '> contact', type: 'command' },
        { text: 'SECURE TRANSCEIVER CODES:', type: 'system' },
        { text: '  - EMAIL: devanicham10@gmail.com', type: 'info' },
        { text: '  - PHONE: +91 9372812969', type: 'info' },
        { text: '  - LINKEDIN: linkedin.com/in/devendra-nicham-40931726b', type: 'info' },
        { text: '  - GITHUB: github.com/dev10-tech', type: 'info' }
      ];
    } else if (query === 'clear') {
      setHistory([]);
      return;
    } else if (query === '') {
      return;
    } else {
      output = [
        { text: `> ${cmd}`, type: 'command' },
        { text: `COMMAND ERROR: Identifier "${cmd}" not recognized. Type "help" for lookup.`, type: 'error' }
      ];
      playSound('overload');
    }

    setHistory((prev) => [...prev, ...output]);
    onAlert(`Terminal Command: ${query}`);
    playSound('beep');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className={`console-drawer ${isOpen ? 'open' : ''}`}>
      <div className="console-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="status-dot"></span>
          <span style={{ fontFamily: 'Space Grotesk', fontSize: '0.85rem', fontWeight: 600 }}>DEVELOPER COMMAND CONSOLE</span>
        </div>
        <button onClick={onClose} style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          fontSize: '0.9rem'
        }}>&times; CLOSE</button>
      </div>
      <div className="console-body" ref={bodyRef}>
        {history.map((log, idx) => (
          <div key={idx} style={{
            color: log.type === 'command' ? 'var(--primary-accent)' : 
                   log.type === 'error' ? 'var(--danger-red)' : 
                   log.type === 'system' ? 'var(--green-active)' : 'var(--text-primary)',
            marginBottom: '4px'
          }}>
            {log.text}
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="console-input-area">
        <span style={{ color: 'var(--text-muted)' }}>visitor@devendra-pc:~$</span>
        <input 
          type="text" 
          className="console-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command here (e.g. skills, projects, education)..."
        />
      </form>
    </div>
  );
}
