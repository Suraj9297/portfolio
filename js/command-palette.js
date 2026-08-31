/**
 * Developer Command Palette (Cmd + K / Ctrl + K)
 * Keyboard-driven navigation and developer action menu
 */

document.addEventListener('DOMContentLoaded', () => {
  const paletteModal = document.getElementById('commandPaletteModal');
  const paletteInput = document.getElementById('commandPaletteInput');
  const paletteResults = document.getElementById('commandPaletteResults');
  const paletteTriggers = document.querySelectorAll('.open-palette-btn');

  if (!paletteModal || !paletteInput || !paletteResults) return;

  const commands = [
    { id: 'nav-projects', title: 'Go to Projects Lab', category: 'Navigation', icon: 'fas fa-flask', action: () => scrollToId('projects') },
    { id: 'nav-skills', title: 'Go to Skill Radar', category: 'Navigation', icon: 'fas fa-layer-group', action: () => scrollToId('skills') },
    { id: 'nav-timeline', title: 'Go to Roadmap & Timeline', category: 'Navigation', icon: 'fas fa-code-branch', action: () => scrollToId('timeline') },
    { id: 'nav-academics', title: 'Go to Education & Certs', category: 'Navigation', icon: 'fas fa-graduation-cap', action: () => scrollToId('education') },
    { id: 'nav-terminal', title: 'Go to Developer Terminal', category: 'Navigation', icon: 'fas fa-terminal', action: () => scrollToId('terminal') },
    { id: 'act-resume', title: 'View / Print Resume (CV)', category: 'Actions', icon: 'fas fa-file-alt', action: () => window.openResumeModal() },
    { id: 'act-theme', title: 'Toggle Light / Dark Mode', category: 'Actions', icon: 'fas fa-adjust', action: () => window.toggleTheme() },
    { id: 'act-email', title: 'Copy Email Address', category: 'Contact', icon: 'fas fa-envelope', action: () => window.copyToClipboard('surajtiwari93042@gmail.com', 'Email Address') },
    { id: 'act-phone', title: 'Copy Phone Number', category: 'Contact', icon: 'fas fa-phone', action: () => window.copyToClipboard('+919297559463', 'Phone Number') },
    { id: 'act-github', title: 'Open GitHub Profile', category: 'Social', icon: 'fab fa-github', action: () => window.open('https://github.com/Suraj9297', '_blank') },
    { id: 'act-linkedin', title: 'Open LinkedIn Profile', category: 'Social', icon: 'fab fa-linkedin', action: () => window.open('https://www.linkedin.com/in/surajtiwary', '_blank') }
  ];

  let selectedIndex = 0;
  let currentFiltered = [...commands];

  function openPalette() {
    paletteModal.classList.add('active');
    paletteInput.value = '';
    paletteInput.focus();
    renderResults(commands);
    document.body.style.overflow = 'hidden';
  }

  function closePalette() {
    paletteModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function renderResults(list) {
    currentFiltered = list;
    selectedIndex = 0;

    if (list.length === 0) {
      paletteResults.innerHTML = `
        <div style="padding: 24px; text-align: center; color: var(--text-muted); font-size: 0.85rem; font-family: 'JetBrains Mono', monospace;">
          No matching commands found
        </div>
      `;
      return;
    }

    paletteResults.innerHTML = list.map((item, i) => `
      <div class="palette-item ${i === 0 ? 'selected' : ''}" data-index="${i}">
        <div style="display: flex; align-items: center; gap: 12px;">
          <i class="${item.icon}" style="color: var(--primary); font-size: 0.95rem; width: 18px; text-align: center;"></i>
          <span style="font-weight: 500; font-size: 0.88rem; color: var(--text-primary);">${item.title}</span>
        </div>
        <span class="palette-category">${item.category}</span>
      </div>
    `).join('');

    // Click on item
    paletteResults.querySelectorAll('.palette-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.getAttribute('data-index'));
        executeItem(idx);
      });
    });
  }

  function executeItem(idx) {
    if (currentFiltered[idx]) {
      closePalette();
      currentFiltered[idx].action();
    }
  }

  function updateSelection(newIdx) {
    const items = paletteResults.querySelectorAll('.palette-item');
    if (!items.length) return;
    if (newIdx < 0) newIdx = items.length - 1;
    if (newIdx >= items.length) newIdx = 0;
    selectedIndex = newIdx;

    items.forEach((item, i) => {
      if (i === selectedIndex) {
        item.classList.add('selected');
        item.scrollIntoView({ block: 'nearest' });
      } else {
        item.classList.remove('selected');
      }
    });
  }

  // Keyboard Shortcuts: Cmd+K / Ctrl+K & Escape
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteModal.classList.contains('active')) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === 'Escape' && paletteModal.classList.contains('active')) {
      closePalette();
    }
  });

  // Palette Input Search Filter
  paletteInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (!query) {
      renderResults(commands);
      return;
    }

    const filtered = commands.filter(cmd => 
      cmd.title.toLowerCase().includes(query) || 
      cmd.category.toLowerCase().includes(query)
    );
    renderResults(filtered);
  });

  paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSelection(selectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSelection(selectedIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeItem(selectedIndex);
    }
  });

  // Click triggers
  paletteTriggers.forEach(btn => btn.addEventListener('click', openPalette));

  paletteModal.addEventListener('click', (e) => {
    if (e.target === paletteModal) {
      closePalette();
    }
  });
});