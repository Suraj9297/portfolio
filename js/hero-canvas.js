/**
 * Interactive 3D Wireframe & Particle Canvas for Hero Section
 * Renders an interactive geometric wireframe with depth, rotation, and mouse reactivity.
 */

(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let animationFrameId;

  let mouseX = 0;
  let mouseY = 0;
  let targetRotX = 0;
  let targetRotY = 0;
  let currentRotX = 0;
  let currentRotY = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }

  window.addEventListener('resize', resize);
  resize();

  // Generate 3D Geodesic / Torus-Knot / Polyhedron nodes
  const nodes = [];
  const radius = Math.min(width, height) * 0.38 || 140;
  const numRings = 8;
  const nodesPerRing = 12;

  for (let i = 0; i < numRings; i++) {
    const phi = (i / (numRings - 1)) * Math.PI - Math.PI / 2;
    const rRing = radius * Math.cos(phi);
    const y = radius * Math.sin(phi);

    for (let j = 0; j < nodesPerRing; j++) {
      const theta = (j / nodesPerRing) * Math.PI * 2 + (i % 2) * (Math.PI / nodesPerRing);
      const x = rRing * Math.cos(theta);
      const z = rRing * Math.sin(theta);
      nodes.push({ x, y, z, baseRadius: 2.2 });
    }
  }

  // Mouse move listener
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX = (e.clientX - centerX) / (window.innerWidth / 2);
    mouseY = (e.clientY - centerY) / (window.innerHeight / 2);
    targetRotY = mouseX * 0.8;
    targetRotX = -mouseY * 0.8;
  });

  let baseTime = 0;

  function rotateX(node, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const y = node.y * cos - node.z * sin;
    const z = node.y * sin + node.z * cos;
    return { x: node.x, y, z };
  }

  function rotateY(node, angle) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const x = node.x * cos + node.z * sin;
    const z = -node.x * sin + node.z * cos;
    return { x, y: node.y, z };
  }

  function render() {
    baseTime += 0.008;

    // Smooth lerp rotation
    currentRotX += (targetRotX - currentRotX) * 0.05;
    currentRotY += (targetRotY - currentRotY) * 0.05;

    const rotX = currentRotX + Math.sin(baseTime * 0.5) * 0.15;
    const rotY = currentRotY + baseTime * 0.35;

    ctx.clearRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;
    const fov = 420;

    const projected = [];

    for (let i = 0; i < nodes.length; i++) {
      let node = nodes[i];
      let r = rotateY(node, rotY);
      r = rotateX(r, rotX);

      // Perspective projection
      const scale = fov / (fov + r.z + radius);
      const px = r.x * scale + centerX;
      const py = r.y * scale + centerY;
      const alpha = Math.max(0.1, (r.z + radius) / (2 * radius));

      projected.push({
        x: px,
        y: py,
        z: r.z,
        scale: scale,
        alpha: alpha,
        index: i
      });
    }

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const primaryColor = isLight ? '79, 70, 229' : '99, 102, 241';
    const cyanColor = isLight ? '8, 145, 178' : '6, 182, 212';

    // Draw connecting wireframe lines
    ctx.lineWidth = 1;
    for (let i = 0; i < projected.length; i++) {
      const p1 = projected[i];
      for (let j = i + 1; j < projected.length; j++) {
        const p2 = projected[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 65) {
          const lineAlpha = (1 - dist / 65) * Math.min(p1.alpha, p2.alpha) * 0.6;
          ctx.strokeStyle = `rgba(${primaryColor}, ${lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes / particles
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const r = (nodes[i].baseRadius * p.scale) * (0.8 + 0.3 * Math.sin(baseTime * 2 + i));
      
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1, r), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${cyanColor}, ${p.alpha * 0.9})`;
      ctx.fill();
    }

    animationFrameId = requestAnimationFrame(render);
  }

  render();
})();