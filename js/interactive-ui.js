/* ==========================================================
   VisionAttend - Innovative UI Engine & Micro-Interactions (v4.0)
   Features: 3D Card Parallax, Mouse Spotlights, Audio Synthesizer,
             Animated Number Counters, Holographic ID, Command Palette
   ========================================================== */

class InteractiveUIEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = true;
    this.initAudio();
  }

  initAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioCtx();
    } catch (e) {
      console.warn("Web Audio not supported", e);
    }
  }

  playSound(type = 'click') {
    if (!this.soundEnabled || !this.audioCtx) return;
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const gain = this.audioCtx.createGain();

    if (type === 'hover') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(560, now + 0.04);
      gain.gain.setValueAtTime(0.02, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'click') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.06);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'lock') {
      // High-tech camera lock-on chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(920, now);
      osc.frequency.setValueAtTime(1280, now + 0.06);
      osc.frequency.setValueAtTime(1760, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'success') {
      // Pleasant chord
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const o = this.audioCtx.createOscillator();
        const g = this.audioCtx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, now + i * 0.04);
        g.gain.setValueAtTime(0.04, now + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        o.connect(g);
        g.connect(this.audioCtx.destination);
        o.start(now + i * 0.04);
        o.stop(now + 0.35);
      });
    }
  }

  // Mouse Spotlight Effect on Cards
  initCardSpotlights() {
    document.querySelectorAll('.card, .stat-card, .classroom-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        // Subtle 3D Tilt
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = ((y - cy) / cy) * -4;
        const rotateY = ((x - cx) / cx) * 4;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    });
  }

  // Smooth Animated Number Counter
  animateNumbers() {
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target = parseFloat(el.getAttribute('data-counter'));
      const isPercent = el.textContent.includes('%') || el.getAttribute('data-suffix') === '%';
      const duration = 1200;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease Out Quart
        const ease = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(target * ease);

        el.textContent = isPercent ? `${current}%` : `${current}`;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = isPercent ? `${target}%` : `${target}`;
        }
      }
      requestAnimationFrame(update);
    });
  }

  // Global Command Palette (⌘K / Ctrl+K)
  initCommandPalette() {
    let palette = document.getElementById('command-palette');
    if (!palette) {
      const div = document.createElement('div');
      div.id = 'command-palette';
      div.className = 'command-palette-backdrop';
      div.innerHTML = `
        <div class="command-palette-modal">
          <div class="command-palette-header">
            <i data-lucide="search" style="width: 18px; height: 18px; color: var(--accent-primary);"></i>
            <input type="text" id="cmd-input" placeholder="Type a command or jump to page... (e.g. Live, Roster, Analytics)" autocomplete="off">
            <span class="kbd">ESC</span>
          </div>
          <div class="command-palette-results" id="cmd-results">
            <div class="cmd-item active" onclick="window.location.href='live-attendance.html'">
              <div style="display:flex;align-items:center;gap:10px;">
                <i data-lucide="video" style="color:var(--status-success);"></i>
                <span>Launch Live Face Recognition Session</span>
              </div>
              <span class="kbd">↵</span>
            </div>
            <div class="cmd-item" onclick="window.location.href='teacher-classroom.html'">
              <div style="display:flex;align-items:center;gap:10px;">
                <i data-lucide="users" style="color:var(--accent-primary);"></i>
                <span>View DSA Classroom Roster & Dossiers</span>
              </div>
              <span class="kbd">↵</span>
            </div>
            <div class="cmd-item" onclick="window.location.href='create-classroom.html'">
              <div style="display:flex;align-items:center;gap:10px;">
                <i data-lucide="plus-circle" style="color:var(--status-info);"></i>
                <span>Create New Classroom & Generate QR</span>
              </div>
              <span class="kbd">↵</span>
            </div>
            <div class="cmd-item" onclick="window.location.href='analytics.html'">
              <div style="display:flex;align-items:center;gap:10px;">
                <i data-lucide="bar-chart-3" style="color:var(--accent-secondary);"></i>
                <span>Open Visual Analytics & Compliance Alerts</span>
              </div>
              <span class="kbd">↵</span>
            </div>
            <div class="cmd-item" onclick="window.authManager.switchRole(window.authManager.isTeacher() ? 'student' : 'teacher')">
              <div style="display:flex;align-items:center;gap:10px;">
                <i data-lucide="refresh-cw" style="color:var(--status-warning);"></i>
                <span>Toggle Teacher / Student View</span>
              </div>
              <span class="kbd">↵</span>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(div);
      if (window.lucide) window.lucide.createIcons();

      div.addEventListener('click', (e) => {
        if (e.target === div) this.toggleCommandPalette(false);
      });

      const input = div.querySelector('#cmd-input');
      input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase();
        div.querySelectorAll('.cmd-item').forEach(item => {
          const text = item.textContent.toLowerCase();
          item.style.display = text.includes(q) ? 'flex' : 'none';
        });
      });
    }

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        this.toggleCommandPalette();
      } else if (e.key === 'Escape') {
        this.toggleCommandPalette(false);
      }
    });
  }

  toggleCommandPalette(force) {
    const palette = document.getElementById('command-palette');
    if (!palette) return;
    const shouldOpen = force !== undefined ? force : !palette.classList.contains('active');
    palette.classList.toggle('active', shouldOpen);
    if (shouldOpen) {
      this.playSound('click');
      const input = palette.querySelector('#cmd-input');
      if (input) {
        input.value = '';
        input.focus();
      }
    }
  }
}

window.uiEngine = new InteractiveUIEngine();

document.addEventListener('DOMContentLoaded', () => {
  window.uiEngine.initCardSpotlights();
  window.uiEngine.animateNumbers();
  window.uiEngine.initCommandPalette();

  // Attach subtle audio feedback to buttons
  document.querySelectorAll('.btn, .nav-item, .segment-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => window.uiEngine.playSound('hover'));
    btn.addEventListener('click', () => window.uiEngine.playSound('click'));
  });
});
