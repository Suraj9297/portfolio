/**
 * Interactive Project Lab Simulators
 * In-browser interactive mini-demos for VisionAttend, Distributed Storage, Live Chat, and Gesture Puzzle.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Tab switcher for Project Cards: "Overview" vs "Interactive Sim"
  const projectCards = document.querySelectorAll('.project-lab-card');

  projectCards.forEach(card => {
    const tabBtns = card.querySelectorAll('.project-tab-btn');
    const tabContents = card.querySelectorAll('.project-tab-content');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        tabContents.forEach(content => {
          if (content.getAttribute('data-tab-content') === targetTab) {
            content.style.display = 'block';
          } else {
            content.style.display = 'none';
          }
        });
      });
    });
  });

  // --------------------------------------------------------------------------
  // 1. VisionAttend Face Scanner Simulator
  // --------------------------------------------------------------------------
  const scanCanvas = document.getElementById('visionScanCanvas');
  const scanLog = document.getElementById('visionScanLog');
  const scanBtn = document.getElementById('triggerScanBtn');

  if (scanCanvas && scanLog) {
    const ctx = scanCanvas.getContext('2d');
    let scanActive = false;
    let scanProgress = 0;

    function drawIdleFeed() {
      ctx.fillStyle = '#080a10';
      ctx.fillRect(0, 0, scanCanvas.width, scanCanvas.height);

      // Grid mesh
      ctx.strokeStyle = 'rgba(99, 102, 241, 0.15)';
      ctx.lineWidth = 1;
      for (let x = 0; x < scanCanvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, scanCanvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < scanCanvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(scanCanvas.width, y);
        ctx.stroke();
      }

      // Simulated Face Silhouette
      ctx.strokeStyle = scanActive ? '#06b6d4' : '#6366f1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(140, 90, 45, 0, Math.PI * 2);
      ctx.stroke();

      // Bounding Box
      const boxX = 85;
      const boxY = 35;
      const boxW = 110;
      const boxH = 120;

      ctx.strokeStyle = scanActive ? '#10b981' : '#6366f1';
      ctx.strokeRect(boxX, boxY, boxW, boxH);

      // Corner target brackets
      const cornerLen = 14;
      ctx.lineWidth = 3;
      ctx.strokeStyle = scanActive ? '#10b981' : '#06b6d4';

      // Top-left
      ctx.beginPath();
      ctx.moveTo(boxX, boxY + cornerLen);
      ctx.lineTo(boxX, boxY);
      ctx.lineTo(boxX + cornerLen, boxY);
      ctx.stroke();

      // Top-right
      ctx.beginPath();
      ctx.moveTo(boxX + boxW - cornerLen, boxY);
      ctx.lineTo(boxX + boxW, boxY);
      ctx.lineTo(boxX + boxW, boxY + cornerLen);
      ctx.stroke();

      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(boxX, boxY + boxH - cornerLen);
      ctx.lineTo(boxX, boxY + boxH);
      ctx.lineTo(boxX + cornerLen, boxY + boxH);
      ctx.stroke();

      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(boxX + boxW - cornerLen, boxY + boxH);
      ctx.lineTo(boxX + boxW, boxY + boxH);
      ctx.lineTo(boxX + boxW, boxY + boxH - cornerLen);
      ctx.stroke();

      // Scanning line animation
      if (scanActive) {
        scanProgress += 0.05;
        const lineY = boxY + ((Math.sin(scanProgress) + 1) / 2) * boxH;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(boxX + 2, lineY);
        ctx.lineTo(boxX + boxW - 2, lineY);
        ctx.stroke();

        ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.fillRect(boxX, boxY, boxW, lineY - boxY);
      }

      // HUD Text
      ctx.font = '10px JetBrains Mono';
      ctx.fillStyle = scanActive ? '#10b981' : '#94a3b8';
      ctx.fillText(scanActive ? 'TRACKING: 99.4% CONFIDENCE' : 'STANDBY - READY TO SCAN', 10, 185);

      requestAnimationFrame(drawIdleFeed);
    }

    drawIdleFeed();

    if (scanBtn) {
      scanBtn.addEventListener('click', () => {
        scanActive = true;
        scanLog.innerHTML = `<span style="color: var(--accent-cyan);">> Initializing OpenCV Face Cascade...</span><br/>> Detecting landmarks [128-d encoding]...`;

        setTimeout(() => {
          scanLog.innerHTML += `<br/><span style="color: var(--accent-emerald);">> Identity Verified: Suraj Kumar Tiwary (Roll: 1220489)</span><br/>> SQLite Attendance Record #4092 Committed.`;
          scanActive = false;
        }, 1600);
      });
    }
  }

  // --------------------------------------------------------------------------
  // 2. Distributed Storage Interactive Tree Explorer
  // --------------------------------------------------------------------------
  const treeItems = document.querySelectorAll('.tree-node');
  const treeSearchInput = document.getElementById('treeSearchInput');
  const fileMetaDisplay = document.getElementById('fileMetaDisplay');

  const fileMetadata = {
    'video_stream_01.mp4': { size: '48.2 MB', mime: 'video/mp4', chunkCount: 16, pgId: 'uuid_a78c_4901' },
    'attendance_log.db': { size: '1.2 MB', mime: 'application/x-sqlite3', chunkCount: 1, pgId: 'uuid_b21f_8830' },
    'neural_weights.onnx': { size: '112.8 MB', mime: 'application/octet-stream', chunkCount: 38, pgId: 'uuid_c90d_1102' },
    'system_schema.prisma': { size: '14.6 KB', mime: 'text/plain', chunkCount: 1, pgId: 'uuid_d34e_9944' }
  };

  treeItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const isFolder = item.classList.contains('is-folder');
      if (isFolder) {
        item.classList.toggle('expanded');
      } else {
        const fileName = item.getAttribute('data-filename');
        const meta = fileMetadata[fileName];
        if (meta && fileMetaDisplay) {
          fileMetaDisplay.innerHTML = `
            <strong>File:</strong> ${fileName}<br/>
            <strong>Size:</strong> ${meta.size} • <strong>MIME:</strong> ${meta.mime}<br/>
            <strong>Chunks:</strong> ${meta.chunkCount} parts • <strong>Prisma ID:</strong> <code>${meta.pgId}</code>
          `;
        }
      }
    });
  });

  if (treeSearchInput) {
    treeSearchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      document.querySelectorAll('.tree-file').forEach(file => {
        const text = file.textContent.toLowerCase();
        if (!q || text.includes(q)) {
          file.style.display = 'flex';
        } else {
          file.style.display = 'none';
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. Real-Time WebSocket Chat Simulator
  // --------------------------------------------------------------------------
  const chatMessages = document.getElementById('simChatMessages');
  const chatInput = document.getElementById('simChatInput');
  const chatSendBtn = document.getElementById('simChatSendBtn');
  const chatTypingIndicator = document.getElementById('simChatTyping');

  const botResponses = [
    'Hey! WebSocket stream connected with sub-30ms latency.',
    'Message persisted to MongoDB Atlas collection.',
    'File and image uploads are handled via Multer chunk streaming.',
    'Socket.IO room authenticated for session user separation.'
  ];
  let responseIndex = 0;

  function sendChatMessage() {
    if (!chatInput || !chatMessages) return;
    const msg = chatInput.value.trim();
    if (!msg) return;

    // Append user message
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble chat-bubble-user';
    userBubble.innerHTML = `
      <span>${msg}</span>
      <span class="chat-receipt"><i class="fas fa-check-double" style="color: #38bdf8;"></i></span>
    `;
    chatMessages.appendChild(userBubble);
    chatInput.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Show typing status
    if (chatTypingIndicator) chatTypingIndicator.style.display = 'flex';

    setTimeout(() => {
      if (chatTypingIndicator) chatTypingIndicator.style.display = 'none';
      const botBubble = document.createElement('div');
      botBubble.className = 'chat-bubble chat-bubble-bot';
      botBubble.textContent = botResponses[responseIndex % botResponses.length];
      responseIndex++;
      chatMessages.appendChild(botBubble);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 900);
  }

  if (chatSendBtn && chatInput) {
    chatSendBtn.addEventListener('click', sendChatMessage);
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Gesture Puzzle Game Mini Simulator
  // --------------------------------------------------------------------------
  const puzzleGrid = document.getElementById('puzzleGrid');
  const puzzleShuffleBtn = document.getElementById('puzzleShuffleBtn');
  const puzzleSolveBtn = document.getElementById('puzzleSolveBtn');
  const puzzleStatus = document.getElementById('puzzleStatus');

  if (puzzleGrid) {
    let tiles = [1, 2, 3, 4, 5, 6, 7, 8, null];

    function renderPuzzle() {
      puzzleGrid.innerHTML = '';
      tiles.forEach((val, idx) => {
        const tile = document.createElement('div');
        tile.className = `puzzle-tile ${val === null ? 'empty' : ''}`;
        tile.textContent = val !== null ? val : '';
        tile.addEventListener('click', () => moveTile(idx));
        puzzleGrid.appendChild(tile);
      });

      checkWin();
    }

    function moveTile(idx) {
      const emptyIdx = tiles.indexOf(null);
      const validMoves = [
        idx - 1, // left
        idx + 1, // right
        idx - 3, // up
        idx + 3  // down
      ];

      // Handle row wrap boundary
      if (idx % 3 === 0 && emptyIdx === idx - 1) return;
      if (idx % 3 === 2 && emptyIdx === idx + 1) return;

      if (validMoves.includes(emptyIdx)) {
        tiles[emptyIdx] = tiles[idx];
        tiles[idx] = null;
        renderPuzzle();
      }
    }

    function shufflePuzzle() {
      for (let i = 0; i < 40; i++) {
        const emptyIdx = tiles.indexOf(null);
        const candidates = [];
        if (emptyIdx % 3 > 0) candidates.push(emptyIdx - 1);
        if (emptyIdx % 3 < 2) candidates.push(emptyIdx + 1);
        if (emptyIdx - 3 >= 0) candidates.push(emptyIdx - 3);
        if (emptyIdx + 3 < 9) candidates.push(emptyIdx + 3);
        const randomMove = candidates[Math.floor(Math.random() * candidates.length)];
        tiles[emptyIdx] = tiles[randomMove];
        tiles[randomMove] = null;
      }
      if (puzzleStatus) puzzleStatus.textContent = 'Puzzle Shuffled! Click adjacent tiles to move.';
      renderPuzzle();
    }

    function autoSolve() {
      tiles = [1, 2, 3, 4, 5, 6, 7, 8, null];
      if (puzzleStatus) puzzleStatus.textContent = 'Solved! MediaPipe Gestures Simulated 🎯';
      renderPuzzle();
    }

    function checkWin() {
      const winPattern = [1, 2, 3, 4, 5, 6, 7, 8, null];
      const isWon = tiles.every((v, i) => v === winPattern[i]);
      if (isWon && puzzleStatus && puzzleStatus.textContent.includes('Shuffled')) {
        puzzleStatus.innerHTML = '<span style="color: var(--accent-emerald); font-weight: 700;">Completed! Hand-Gesture Pinch Validated 🎉</span>';
      }
    }

    if (puzzleShuffleBtn) puzzleShuffleBtn.addEventListener('click', shufflePuzzle);
    if (puzzleSolveBtn) puzzleSolveBtn.addEventListener('click', autoSolve);

    renderPuzzle();
  }
});