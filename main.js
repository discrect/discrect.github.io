// ═══════════════════════════════════════════
//  main.js — aceeee75 profile
// ═══════════════════════════════════════════

// ── INTRO CLICK SCREEN ──────────────────────
const introScreen = document.getElementById('intro-screen');
const mainContent = document.getElementById('main-content');
const introRipple = document.getElementById('intro-ripple-container');

function launchIntroRipple(x, y) {
  for (let i = 0; i < 4; i++) {
    const r = document.createElement('div');
    r.style.cssText = `
      position: absolute;
      left: ${x}px; top: ${y}px;
      width: 8px; height: 8px;
      border: 1px solid rgba(255,255,255,${0.7 - i * 0.15});
      border-radius: 50%;
      transform: translate(-50%,-50%) scale(0);
      animation: ripple-expand ${0.8 + i * 0.1}s ${i * 0.07}s ease-out forwards;
    `;
    introRipple.appendChild(r);
    setTimeout(() => r.remove(), 1200);
  }
}

// Inject ripple keyframe for intro
const introStyle = document.createElement('style');
introStyle.textContent = `
  @keyframes ripple-expand {
    to { transform: translate(-50%,-50%) scale(60); opacity: 0; }
  }
  @keyframes spark-fly {
    to { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
  }
  @keyframes sparkle-fade {
    0%   { opacity: 1; transform: translate(-50%,-50%) scale(1) rotate(0deg); }
    100% { opacity: 0; transform: translate(-50%,-120%) scale(0) rotate(180deg); }
  }
  @keyframes dot-fade {
    0%   { opacity: 0.9; transform: translate(-50%,-50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%,-50%) scale(0); }
  }
  @keyframes label-echo {
    0%   { opacity: 1; transform: translate(-50%,-50%) scale(1); }
    100% { opacity: 0; transform: translate(-50%,-85px) scale(0.8); }
  }
`;
document.head.appendChild(introStyle);

introScreen.addEventListener('click', (e) => {
  launchIntroRipple(e.clientX, e.clientY);

  setTimeout(() => {
    introScreen.classList.add('fade-out');
    mainContent.classList.remove('hidden');
    setTimeout(() => {
      introScreen.style.display = 'none';
      initMainPage();
    }, 820);
  }, 120);
});

// ── MAIN PAGE INIT ───────────────────────────
function initMainPage() {

  // ── SPARKLE CURSOR TRAIL ─────────────────
  const sparkleContainer = document.getElementById('sparkle-container');
  const stars = ['✦', '✧', '★', '✸', '·', '⋆', '*'];
  const colors = ['#fff', 'rgba(255,255,255,0.8)', 'rgba(200,200,255,0.7)', 'rgba(255,240,200,0.7)'];

  let lastSparkleX = 0, lastSparkleY = 0;

  document.addEventListener('mousemove', (e) => {
    const dx = e.clientX - lastSparkleX;
    const dy = e.clientY - lastSparkleY;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 8) return; // throttle

    lastSparkleX = e.clientX;
    lastSparkleY = e.clientY;

    // Star sparkle
    const star = document.createElement('div');
    star.className = 'sparkle-star';
    star.textContent = stars[Math.floor(Math.random() * stars.length)];
    star.style.left = (e.clientX + (Math.random()-0.5)*16) + 'px';
    star.style.top  = (e.clientY + (Math.random()-0.5)*16) + 'px';
    star.style.color = colors[Math.floor(Math.random() * colors.length)];
    star.style.fontSize = (8 + Math.random() * 10) + 'px';
    star.style.animationDuration = (0.5 + Math.random() * 0.4) + 's';
    sparkleContainer.appendChild(star);
    setTimeout(() => star.remove(), 800);

    // Glowing dot trail
    const dot = document.createElement('div');
    dot.className = 'sparkle-dot';
    dot.style.left = e.clientX + 'px';
    dot.style.top  = e.clientY + 'px';
    dot.style.background = colors[Math.floor(Math.random() * colors.length)];
    dot.style.width  = (2 + Math.random() * 4) + 'px';
    dot.style.height = dot.style.width;
    dot.style.boxShadow = `0 0 6px ${colors[0]}`;
    dot.style.animationDuration = (0.3 + Math.random() * 0.25) + 's';
    sparkleContainer.appendChild(dot);
    setTimeout(() => dot.remove(), 600);
  });

  // ── CLICK RIPPLES + SPARKS ───────────────
  const rippleContainer = document.getElementById('ripple-container');

  document.addEventListener('click', (e) => {
    // 3 rings
    ['', 'r2', 'r3'].forEach((cls, i) => {
      const r = document.createElement('div');
      r.className = 'ripple' + (cls ? ' ' + cls : '');
      r.style.left = e.clientX + 'px';
      r.style.top  = e.clientY + 'px';
      rippleContainer.appendChild(r);
      setTimeout(() => r.remove(), 950);
    });

    // Spark burst
    const count = 12 + Math.floor(Math.random() * 6);
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div');
      s.className = 'spark';
      const angle = (i / count) * 360;
      const dist  = 28 + Math.random() * 55;
      const rad   = angle * Math.PI / 180;
      s.style.left = e.clientX + 'px';
      s.style.top  = e.clientY + 'px';
      s.style.setProperty('--tx', Math.cos(rad) * dist + 'px');
      s.style.setProperty('--ty', Math.sin(rad) * dist + 'px');
      s.style.animationDuration = (0.4 + Math.random() * 0.3) + 's';
      rippleContainer.appendChild(s);
      setTimeout(() => s.remove(), 750);
    }
  });

  // ── BACKGROUND CANVAS (soft moving orbs) ─
  const bgCanvas = document.getElementById('bg-canvas');
  const bgCtx    = bgCanvas.getContext('2d');

  function resizeBg() {
    bgCanvas.width  = window.innerWidth;
    bgCanvas.height = window.innerHeight;
  }
  resizeBg();
  window.addEventListener('resize', resizeBg);

  const orbs = [
    { x: window.innerWidth*0.2,  y: window.innerHeight*0.3, r: 280, vx: 0.2,  vy: 0.15, hue: 220 },
    { x: window.innerWidth*0.8,  y: window.innerHeight*0.6, r: 320, vx:-0.18, vy: 0.2,  hue: 240 },
    { x: window.innerWidth*0.5,  y: window.innerHeight*0.1, r: 200, vx: 0.1,  vy: 0.28, hue: 210 },
    { x: window.innerWidth*0.7,  y: window.innerHeight*0.9, r: 240, vx:-0.22, vy:-0.12, hue: 230 },
  ];

  function drawBg() {
    bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    orbs.forEach(o => {
      o.x += o.vx; o.y += o.vy;
      if (o.x < -o.r) o.x = bgCanvas.width + o.r;
      if (o.x > bgCanvas.width + o.r) o.x = -o.r;
      if (o.y < -o.r) o.y = bgCanvas.height + o.r;
      if (o.y > bgCanvas.height + o.r) o.y = -o.r;
      const g = bgCtx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
      g.addColorStop(0, `hsla(${o.hue}, 15%, 55%, 0.022)`);
      g.addColorStop(1, 'transparent');
      bgCtx.fillStyle = g;
      bgCtx.beginPath();
      bgCtx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      bgCtx.fill();
    });
    requestAnimationFrame(drawBg);
  }
  drawBg();

  // ── FLOATING PARTICLES ───────────────────
  const particleContainer = document.getElementById('particles');

  function spawnParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    const dur   = 9 + Math.random() * 14;
    const drift = (Math.random()-0.5) * 180;
    const size  = 1 + Math.random() * 2;
    p.style.cssText = `
      left: ${Math.random()*100}vw;
      width: ${size}px; height: ${size}px;
      --drift: ${drift}px;
      animation-duration: ${dur}s;
      animation-delay: -${Math.random()*dur}s;
    `;
    particleContainer.appendChild(p);
    setTimeout(() => p.remove(), (dur + 4) * 1000);
  }

  for (let i = 0; i < 28; i++) spawnParticle();
  setInterval(spawnParticle, 1100);

  // ── TYPEWRITER ───────────────────────────
  const typedEl    = document.getElementById('typed-name');
  const typeCursor = document.getElementById('type-cursor');
  const fullName   = 'aceeee75';
  let typeIdx = 0;

  function typeChar() {
    if (typeIdx < fullName.length) {
      typedEl.textContent += fullName[typeIdx++];
      setTimeout(typeChar, 70 + Math.random() * 70);
    } else {
      setTimeout(() => {
        if (typeCursor) typeCursor.style.opacity = '0.15';
      }, 2200);
    }
  }
  setTimeout(typeChar, 400);

  // ── VIEW COUNTER ─────────────────────────
  const viewEl = document.getElementById('view-count');
  const target = 99999;
  let   current = 0;
  const step = Math.ceil(target / 65);
  const countTimer = setInterval(() => {
    current = Math.min(current + step, target);
    viewEl.textContent = current.toLocaleString();
    if (current >= target) clearInterval(countTimer);
  }, 14);

  // ── BADGE TOOLTIPS ───────────────────────
  const tooltip = document.getElementById('tooltip');
  document.querySelectorAll('[data-tooltip]').forEach(b => {
    b.addEventListener('mouseenter', () => {
      tooltip.textContent = b.dataset.tooltip;
      tooltip.classList.add('visible');
    });
    b.addEventListener('mousemove', e => {
      tooltip.style.left = (e.clientX + 14) + 'px';
      tooltip.style.top  = (e.clientY - 32) + 'px';
    });
    b.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
  });

  // ── CARD 3D TILT ─────────────────────────
  const card = document.getElementById('card');
  document.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const rx   = ((e.clientY - cy) / (rect.height / 2)) * -4;
    const ry   = ((e.clientX - cx) / (rect.width  / 2)) *  4;
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  document.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  });

  // ── AUDIO TICK ───────────────────────────
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTick(freq = 800, vol = 0.04) {
    try {
      const ctx  = getAudioCtx();
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = freq; osc.type = 'sine';
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.07);
      osc.start(); osc.stop(ctx.currentTime + 0.07);
    } catch(e) {}
  }

  document.querySelectorAll('.link-item').forEach(l => {
    l.addEventListener('mouseenter', () => playTick(900, 0.028));
    l.addEventListener('click', () => playTick(1100, 0.045));
  });

  document.querySelectorAll('.badge').forEach(b => {
    b.addEventListener('mouseenter', () => playTick(680, 0.022));
  });

  document.addEventListener('click', () => playTick(950, 0.03));

  // ── MUSIC PLAYER ─────────────────────────
  const bgMusic    = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');
  const musicBars  = document.getElementById('music-bars');
  const volSlider  = document.getElementById('vol-slider');
  const playIcon   = document.getElementById('music-icon-play');
  const pauseIcon  = document.getElementById('music-icon-pause');

  let musicPlaying = false;

  bgMusic.volume = parseFloat(volSlider.value) / 100;

  musicToggle.addEventListener('click', () => {
    if (!musicPlaying) {
      getAudioCtx();
      bgMusic.play().catch(() => {});
      musicPlaying = true;
      playIcon.style.display  = 'none';
      pauseIcon.style.display = 'block';
      musicBars.classList.remove('paused');
      playTick(500, 0.03);
    } else {
      bgMusic.pause();
      musicPlaying = false;
      playIcon.style.display  = 'block';
      pauseIcon.style.display = 'none';
      musicBars.classList.add('paused');
      playTick(400, 0.025);
    }
  });

  volSlider.addEventListener('input', () => {
    bgMusic.volume = parseFloat(volSlider.value) / 100;
  });

  // ── AVATAR CLICK ─────────────────────────
  const avatarWrap = document.getElementById('avatar-wrap');
  avatarWrap.addEventListener('click', () => {
    const img = avatarWrap.querySelector('.avatar-img');
    img.style.transform = 'scale(0.88) rotate(6deg)';
    setTimeout(() => {
      img.style.transition = 'transform 0.25s cubic-bezier(.34,1.56,.64,1)';
      img.style.transform  = 'scale(1.1) rotate(-3deg)';
      setTimeout(() => { img.style.transform = ''; img.style.transition = ''; }, 280);
    }, 130);
    playTick(660, 0.05);
  });

  // ── VIEWS EASTER EGG ─────────────────────
  const viewsBadge = document.getElementById('views-badge');
  viewsBadge.addEventListener('click', () => {
    const cur = parseInt(viewEl.textContent.replace(/,/g,''));
    const bonus = Math.floor(Math.random() * 150 + 50);
    viewEl.textContent = (cur + bonus).toLocaleString();
    viewsBadge.style.transform = 'scale(1.12)';
    viewsBadge.style.borderColor = 'rgba(255,255,255,0.35)';
    setTimeout(() => {
      viewsBadge.style.transform = '';
      viewsBadge.style.borderColor = '';
    }, 280);
    playTick(880, 0.04);
  });

  // ── LINK LABEL ECHO ──────────────────────
  document.querySelectorAll('.link-item').forEach(link => {
    link.addEventListener('click', e => {
      const echo = document.createElement('div');
      echo.style.cssText = `
        position: fixed;
        left: ${e.clientX}px; top: ${e.clientY}px;
        color: rgba(255,255,255,0.55);
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.62rem; letter-spacing: 2px;
        pointer-events: none; z-index: 9999;
        text-transform: uppercase;
        animation: label-echo 0.75s ease-out forwards;
      `;
      echo.textContent = '→ ' + (link.dataset.label || '');
      document.body.appendChild(echo);
      setTimeout(() => echo.remove(), 800);
    });
  });

  // ── PRESENCE HOVER TICK ──────────────────
  document.getElementById('presence-card').addEventListener('mouseenter', () => playTick(740, 0.022));

} // end initMainPage
