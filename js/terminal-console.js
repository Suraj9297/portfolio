/**
 * Interactive Developer Terminal Console
 * Allows visitors to type terminal commands directly in the browser.
 */

document.addEventListener('DOMContentLoaded', () => {
  const termBody = document.getElementById('termOutput');
  const termInput = document.getElementById('termInput');
  const termForm = document.getElementById('termForm');

  if (!termBody || !termInput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
<span style="color: var(--accent-cyan);">Available Commands:</span>
  <span style="color: var(--primary);">skills</span>       - List technical stack & languages
  <span style="color: var(--primary);">projects</span>     - Show featured software systems
  <span style="color: var(--primary);">education</span>    - Display academic background & CGPA
  <span style="color: var(--primary);">certs</span>        - List verified certificates
  <span style="color: var(--primary);">contact</span>      - Get email, phone, and social handles
  <span style="color: var(--primary);">cv</span> / <span style="color: var(--primary);">resume</span>  - Download official CV (PDF)
  <span style="color: var(--primary);">theme</span>        - Toggle between Dark / Light theme
  <span style="color: var(--primary);">clear</span>        - Clear terminal screen
  <span style="color: var(--primary);">whoami</span>       - Display visitor identity
    `,

    skills: () => `
<span style="color: var(--accent-emerald);">Technical Skills Matrix:</span>
  • <strong style="color: #ffffff;">Languages:</strong> Python, TypeScript, JavaScript (ES6+), C, C++, SQL
  • <strong style="color: #ffffff;">Backend & Systems:</strong> Node.js, Express.js, Socket.IO, REST APIs, Prisma ORM
  • <strong style="color: #ffffff;">Vision & AI:</strong> OpenCV, Google MediaPipe, Face Recognition, Pygame
  • <strong style="color: #ffffff;">Databases:</strong> PostgreSQL, MongoDB Atlas, SQLite, Multer
  • <strong style="color: #ffffff;">Tools & Workflow:</strong> Git, GitHub, VS Code, Postman, LeetCode / DSA
    `,

    projects: () => `
<span style="color: var(--accent-cyan);">Featured Projects:</span>
  1. <strong style="color: #ffffff;">Vision Attend</strong> - Face-Recognition Classroom Attendance (Python, OpenCV, SQLite)
  2. <strong style="color: #ffffff;">Distributed Storage</strong> - Cloud-Grade File Hierarchy (Node.js, TS, PostgreSQL, Prisma)
  3. <strong style="color: #ffffff;">Real-Time Chat</strong> - Full-Stack WebSockets Messaging (Socket.IO, Express, MongoDB)
  4. <strong style="color: #ffffff;">Gesture Puzzle Solver</strong> - Hand-Tracking Camera Game (Python, OpenCV, MediaPipe)
    `,

    education: () => `
<span style="color: var(--accent-amber);">Academic Background:</span>
  • <strong style="color: #ffffff;">Lovely Professional University</strong> (Phagwara, Punjab)
    B.Tech Computer Science & Engineering | <span style="color: var(--accent-emerald);">CGPA: 7.6</span> (Aug 2025 - Present)
  • <strong style="color: #ffffff;">MK Inter College</strong> (Palamu, Jharkhand)
    Higher Secondary Education | Percentage: 79% (2023 - 2024)
  • <strong style="color: #ffffff;">MK DAV Public School</strong> (Medininagar, Jharkhand)
    Secondary Education | Percentage: 89% (2021 - 2022)
    `,

    certs: () => `
<span style="color: var(--accent-rose);">Verified Certificates:</span>
  • Webathon Certificate | Hackathon (2026)
  • C++ Certificate | NeoColab (2026)
  • DBMS Certificate | Simplilearn (2026)
  • Introduction to Artificial Intelligence | Infosys (2026)
  • Time Management Certificate | Professional Program (2025)
    `,

    contact: () => `
<span style="color: var(--accent-cyan);">Direct Contact Channels:</span>
  • Email: <a href="mailto:surajtiwari93042@gmail.com" style="color: var(--primary);">surajtiwari93042@gmail.com</a>
  • Phone: <a href="tel:+919297559463" style="color: var(--primary);">+91 9297559463</a>
  • GitHub: <a href="https://github.com/Suraj9297" target="_blank" style="color: var(--primary);">github.com/Suraj9297</a>
  • LinkedIn: <a href="https://www.linkedin.com/in/surajtiwary" target="_blank" style="color: var(--primary);">linkedin.com/in/surajtiwary</a>
    `,

    resume: () => {
      window.downloadOfficialCV();
      return `<span style="color: var(--accent-emerald);">✓ Initialized download for Suraj_Kumar_Tiwary_CV.pdf</span>`;
    },

    cv: () => {
      window.downloadOfficialCV();
      return `<span style="color: var(--accent-emerald);">✓ Initialized download for Suraj_Kumar_Tiwary_CV.pdf</span>`;
    },

    theme: () => {
      window.toggleTheme();
      return `Switched theme preference.`;
    },

    whoami: () => `visitor@suraj-portfolio.dev [Privileges: Guest / Recruiter]`,
    sudo: () => `<span style="color: var(--accent-rose);">Access granted. Suraj Kumar Tiwary is root.</span>`,
    date: () => new Date().toString(),
    clear: () => {
      termBody.innerHTML = '';
      return '';
    }
  };

  function processCommand(cmdText) {
    const raw = cmdText.trim();
    if (!raw) return;

    commandHistory.push(raw);
    historyIndex = commandHistory.length;

    // Echo input
    const echoLine = document.createElement('div');
    echoLine.className = 'term-line';
    echoLine.innerHTML = `<span class="term-prompt">suraj@portfolio:~$</span> <span style="color: #ffffff;">${raw}</span>`;
    termBody.appendChild(echoLine);

    const parts = raw.toLowerCase().split(' ');
    const cmd = parts[0];

    const outLine = document.createElement('div');
    outLine.className = 'term-line term-response';

    if (commands[cmd]) {
      const output = commands[cmd]();
      if (output) {
        outLine.innerHTML = output;
        termBody.appendChild(outLine);
      }
    } else {
      outLine.innerHTML = `<span style="color: var(--accent-rose);">command not found: ${cmd}</span>. Type <span style="color: var(--primary); font-weight: 600;">help</span> for available commands.`;
      termBody.appendChild(outLine);
    }

    termBody.scrollTop = termBody.scrollHeight;
    termInput.value = '';
  }

  if (termForm) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      processCommand(termInput.value);
    });
  }

  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        termInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        termInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        termInput.value = '';
      }
    }
  });
});