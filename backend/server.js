const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS and JSON parsing
app.use(cors());
app.use(express.json());

// Devendra's Resume Data store
const projects = [
  {
    id: 0,
    title: "IT Skill Gap & Demand Analysis",
    description: "MCA research and market intelligence platform that analyzes industry skill demand from job market data and compares it against student skill availability.",
    tech: ["React", "Vite", "Data Visualization", "Python", "Netlify"],
    liveUrl: "https://it-skill-gap-analysis.netlify.app",
    features: [
      "Analyzes real-world IT job market skill demand trends and emerging technology requirements",
      "Compares industry demand metrics against student skill readiness to highlight critical skill gaps",
      "Interactive research dashboard deployed live on Netlify"
    ]
  },
  {
    id: 1,
    title: "QuickRef.Notes",
    description: "Web-based quick reference platform providing concise and structured information on programming concepts and technologies.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Developed a clean and user-friendly interface for quick access to important topics",
      "Organized programming concepts in an easy-to-navigate format to improve learning efficiency"
    ]
  },
  {
    id: 2,
    title: "Review Hub – Feedback Analysis Platform",
    description: "Website for searching companies and displaying reviews scraped from public sources.",
    tech: ["React + Vite", "Node.js", "Express.js", "MongoDB", "Puppeteer", "Python"],
    features: [
      "Scraped real-time reviews using Puppeteer with stealth anti-bot bypass",
      "Developed REST APIs for reviews, categories, search, and user authentication"
    ]
  },
  {
    id: 3,
    title: "IntraNav AI",
    description: "Mobile application developed for indoor navigation using blueprint-based mapping and route visualization features.",
    tech: ["Flutter", "Spring Boot", "MySQL"],
    features: [
      "Developed the mobile application using Flutter for smooth and responsive performance",
      "Implemented blueprint-based indoor navigation system for navigation inside buildings",
      "Added animated route visualization, search functionality, and saved locations"
    ]
  },
  {
    id: 4,
    title: "Evolve Space Web Application",
    description: "Web application focused on product display and smooth user interaction experience.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "SQL"],
    features: [
      "Designed and developed the frontend using HTML, CSS, and JavaScript",
      "Implemented backend functionality using PHP with SQL database integration",
      "Created responsive UI features for product display and enhanced user experience"
    ]
  }
];

const skills = {
  languages: ["Java", "C", "HTML5", "CSS3"],
  frontend: ["React", "Tailwind CSS"],
  backend: [".NET", "Express.js", "FastAPI", "PHP", "Spring Boot"],
  databases: ["SQL Server", "MySQL", "PostgreSQL", "MongoDB"],
  ai_automation: ["Antigravity", "n8n", "Claude Code", "Lovable AI"],
  tools: ["Eclipse", "VS Code", "Jupyter Notebook"]
};

// System telemetry simulator endpoint
app.get('/api/status', (req, res) => {
  const memoryUsage = process.memoryUsage();
  res.json({
    status: "SYSTEM OPERATIONAL // COR-10",
    uptime: Math.floor(process.uptime()) + "s",
    coreTemperature: Math.floor(Math.random() * 20) + 40, // 40-60 degrees C
    cpuLoad: Math.floor(Math.random() * 30) + 10,       // 10-40% CPU
    shieldIntegrity: 99,
    memoryPool: {
      rss: Math.round(memoryUsage.rss / 1024 / 1024) + " MB",
      heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024) + " MB",
      heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024) + " MB"
    }
  });
});

// GET /api/projects
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

// GET /api/skills
app.get('/api/skills', (req, res) => {
  res.json(skills);
});

// POST /api/contact
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing transmission packets (fields: name, email, message)" });
  }

  console.log(`[LINK SIGNAL RECEIVED] from ${name} (${email}): ${message}`);
  
  res.json({
    success: true,
    code: "TRANSMISSION_SECURED",
    message: "Signal packet recorded. Devendra will contact you shortly."
  });
});

// Launch Server
app.listen(PORT, () => {
  console.log(`[SERVER INITIALIZED] Core active on port ${PORT}`);
});
