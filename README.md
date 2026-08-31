# VisionAttend — "Attendance, Reimagined."
> Real-Time Attendance via Face Recognition & Edge Computer Vision

VisionAttend is a modern, dark futuristic AI SaaS platform designed for high-accuracy, frictionless classroom attendance. Built with 512-D MobileFaceNet neural vector embeddings, real-time webcam tracking, automated deduplication, and student/faculty analytics.

---

## 🚀 Quick Start / How to Run

### Direct Browser Open
Simply double-click or open any HTML page (e.g. `index.html` or `login.html`) directly in Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari.

### Local Development Server
```bash
# Python HTTP Server
python -m http.server 8000

# or Node.js
npx serve .
```
Navigate to:
- Landing Portal: `http://localhost:8000/index.html`
- Sign In / Role Selection: `http://localhost:8000/login.html`
- Teacher Dashboard: `http://localhost:8000/teacher-dashboard.html`
- Live AI Face Recognition Session: `http://localhost:8000/live-attendance.html`
- Student Dashboard: `http://localhost:8000/student-dashboard.html`

---

## 📂 Architecture & File Structure

```
visionattend/
├── css/
│   ├── variables.css           # Design tokens, color palette, typography & spacing
│   ├── global.css              # Reset, typography hierarchy, keyframe animations, toasts
│   ├── components.css          # Navbar, Sidebar, Buttons, Inputs, Modals, Badges, StatCards
│   ├── dashboard.css           # Camera viewport, live HUD overlays, chart cards
│   └── responsive.css          # Mobile drawer & tablet breakpoint rules
├── js/
│   ├── mock-data.js            # Unified localStorage database seed
│   ├── auth.js                 # Session management & 1-click role switcher
│   ├── navigation.js           # Dynamic sidebar renderer & active indicators
│   ├── classroom.js            # Join code generator & dynamic QR code matrix renderer
│   ├── attendance.js           # Ledger management, inline status toggles & CSV export
│   ├── analytics.js            # Chart.js dark-themed visual intelligence charts
│   └── face-recognition.js     # Real webcam CV feed + simulated neural stream & audio chime
├── index.html                  # Landing page & quick module navigator
├── login.html                  # Split-screen auth with interactive neural mesh canvas
├── teacher-dashboard.html      # Teacher command center with KPIs & classroom cards
├── create-classroom.html       # Classroom provisioner with live QR & join code generator
├── teacher-classroom.html      # Classroom roster with inline toggles & student dossiers
├── live-attendance.html        # Live camera stream with face bounding boxes & sound chimes
├── attendance.html             # Master attendance ledger with search, filters & export
├── analytics.html              # Dedicated Chart.js trend charts & exam risk flags
├── student-dashboard.html      # Student hub with attendance gauges & live class links
├── join-classroom.html         # Join via 6-digit code or live QR camera scan
├── student-classroom.html      # Student course overview & personal scan history
├── student-attendance.html     # Subject-by-subject attendance & 75% exam compliance tracker
└── profile.html                # Biometric face profile & webcam re-calibration tool
```

---

## 🌟 Key Features

1. **AI SaaS Futuristic Aesthetic**:
   - Palette: `#070B14`, `#0B1120`, `#111827`, `#243044`, `#6366F1`, `#22C55E`, `#EF4444`.
   - Glassmorphism, technical corner HUD brackets, thin laser scanning line.

2. **Real-Time Edge Computer Vision (`live-attendance.html`)**:
   - Real webcam feed with dynamic face bounding boxes and confidence matching (`Aarav Sharma • 98.4%`).
   - Synthetic Neural Stream mode for demoing face recognition without requiring external hardware.
   - Built-in audio chime synthesizer via Web Audio API on successful recognition.
   - Live deduplication lock & auto-marking into persistent shared storage.

3. **Complete Teacher Workflow**:
   - Dashboard with 4 dynamic KPI stat cards.
   - Dynamic QR Code generator and 6-character join code generation.
   - Student roster table with instant `✓ Present` / `✗ Absent` status toggles.
   - Student Biometric Dossier modal displaying 512-D vector embeddings.
   - 4 Chart.js analytics visualizations and one-click CSV export.

4. **Complete Student Workflow**:
   - Student Dashboard with overall attendance rate and class timetable.
   - Join Classroom via code or simulated QR scanner.
   - Subject-by-subject breakdown with 75% university examination eligibility monitor.
   - Biometric Face Profile page with webcam face calibration & landmark extraction.
