# Devendra Nicham's 3D Robotic Portfolio Website

Welcome to Devendra Dattaguru Nicham's professional 3D developer portfolio. This workspace features an ultra-premium, interactive 3D website styled after a holographic robotic core dashboard. 

The site is designed with a dark, high-contrast palette of neon cyan and deep violet glow elements, incorporating real-time physics simulation, audio synth feedback on user interactions, and an interactive terminal console.

---

## ⚡ Mode 1: Immediate Launch (No Installation Required)

Because Node.js and NPM are not pre-installed or enabled on your system PATH, we provided a **100% self-contained, fully responsive interface** that runs in any browser without compile steps or server initialization.

### How to Run:
1. Open the portfolio folder on your computer.
2. Locate the file **`index.html`** in the root directory.
3. Double-click **`index.html`** to open it directly in your default browser (Chrome, Edge, Firefox, Safari).
4. **Enjoy the experience:** Hover cards, click the switch color or overclock speed buttons, adjust system controls, and use the console terminal (type commands like `skills`, `projects`, `education`, `certifications`, `contact`, or `help`).

---

## 🛠️ Mode 2: Full-Stack React & Node (Production Codebase)

If you install Node.js later (from [nodejs.org](https://nodejs.org/)), you can spin up the modular React client and Node Express backend.

### Project Architecture:
- **/frontend:** Modular client scaffold built with Vite, React, standard Three.js, Lucide icon chips, and layout sheets.
- **/backend:** Node.js Express API engine simulating core telemetry logs, listing resume projects, and receiving contact packets.

### How to Initialize and Run:

#### 1. Start the Node.js Express Backend:
Open your terminal (PowerShell, Command Prompt, or git bash) in the `/backend` folder and run:
```bash
# Navigate to the backend folder
cd backend

# Install Express, Cors, and Dotenv packages
npm install

# Launch the server in development mode (starts on port 5000)
npm run dev
```

#### 2. Start the React Frontend:
Open a second terminal window in the `/frontend` folder and run:
```bash
# Navigate to the frontend folder
cd frontend

# Install React and ThreeJS modules
npm install

# Run the Vite server locally (starts on port 3000)
npm run dev
```

3. Open **`http://localhost:3000`** in your browser. All API endpoints from the React dashboard are proxy-redirected to the Node server at `http://localhost:5000`.
