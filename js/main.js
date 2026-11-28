(() => {
  const CFG = window.SITE_CONFIG || {};

  // === УМНАЯ ЗАГРУЗКА КАРТИНОК С FALLBACK ===
  function loadSmartImg(imgEl, candidates, onFailAll) {
    let idx = 0;
    const tryNext = () => {
      if (idx >= candidates.length) {
        if (onFailAll) onFailAll();
        return;
      }
      imgEl.src = candidates[idx++];
    };
    imgEl.addEventListener('error', tryNext);
    tryNext();
  }

  document.querySelectorAll('img.smart-img').forEach(img => {
    const raw = img.dataset.src || '';
    const list = raw.split('|').map(s => s.trim()).filter(Boolean);
    const isOpt = img.classList.contains('optional-img');
    loadSmartImg(img, list, () => {
      if (isOpt) img.style.display = 'none';
    });
  });

  // Загружаем атмосферный фон стола (back2.jpg / back.jpg)
  (function initBackground() {
    const bgCands = ['assets/back2.jpg', 'play/images/back2.jpg', 'assets/back.jpg', 'play/images/back.jpg'];
    let i = 0;
    const probe = new Image();
    probe.onload = () => {
      document.body.style.backgroundImage = `url('${probe.src}')`;
      document.body.classList.add('has-bg-art');
    };
    probe.onerror = () => {
      i++;
      if (i < bgCands.length) probe.src = bgCands[i];
    };
    probe.src = bgCands[0];
  })();

  // === ЗВУКОВЫЕ ЭФФЕКТЫ (КАК В ИГРЕ) ===
  let sfxEnabled = true;
  let audioCtx = null;
  const sfxBtn = document.getElementById('sfx-toggle');

  function playTone(f, d = 0.08, type = 'sine', vol = 0.055, slide = null) {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f, audioCtx.currentTime);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, audioCtx.currentTime + d);
      g.gain.setValueAtTime(vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + d);
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + d);
    } catch {}
  }

  if (sfxBtn) {
    sfxBtn.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      sfxBtn.textContent = sfxEnabled ? '🔔' : '🔕';
      if (sfxEnabled) playTone(660, 0.09, 'sine', 0.05, 880);
    });
  }

// === ФОНОВАЯ МУЗЫКА МАЯКА (story.mp3) ===
  const bgMusic = new Audio();
  bgMusic.loop = true;
  bgMusic.preload = 'auto';

  const musicCandidates = (CFG.musicTracks && CFG.musicTracks.length)
    ? CFG.musicTracks
    : ['assets/story.mp3', 'play/sounds/story.mp3', 'sounds/story.mp3'];
  const targetMusicVol = typeof CFG.musicVolume === 'number' ? CFG.musicVolume : 0.36;

  let musicCandIdx = 0;
  let musicFailedAll = false;
  let userPausedMusic = false;
  let pillDismissed = false;
  let musicFadeTimer = null;

  const musicBtn = document.getElementById('music-toggle');
  const musicDrawerBtn = document.getElementById('drawer-music-toggle');
  const unlockPill = document.getElementById('music-unlock-pill');
  const unlockDismiss = document.getElementById('music-pill-close');

  bgMusic.addEventListener('error', () => {
    musicCandIdx++;
    if (musicCandIdx < musicCandidates.length) {
      bgMusic.src = musicCandidates[musicCandIdx];
      if (!userPausedMusic) tryPlayMusic(true);
    } else {
      musicFailedAll = true;
      updateMusicUI();
    }
  });

  bgMusic.src = musicCandidates[0];

  function fadeMusicTo(destVol, onDone) {
    clearInterval(musicFadeTimer);
    let step = 0;
    const steps = 12;
    let startVol = targetMusicVol;
    try { startVol = bgMusic.volume; } catch {}

    musicFadeTimer = setInterval(() => {
      step++;
      const v = startVol + (destVol - startVol) * (step / steps);
      try { bgMusic.volume = Math.max(0, Math.min(1, v)); } catch {}
      if (step >= steps) {
        clearInterval(musicFadeTimer);
        if (onDone) onDone();
      }
    }, 45);
  }

  function updateMusicUI() {
    const playing = !bgMusic.paused && !musicFailedAll;
    const showPill = !musicFailedAll && !playing && !userPausedMusic && !pillDismissed;
    if (unlockPill) unlockPill.classList.toggle('show', showPill);

    if (musicBtn) {
      musicBtn.classList.toggle('playing', playing);
      musicBtn.classList.toggle('waiting', !playing && !userPausedMusic && !musicFailedAll);
      musicBtn.textContent = playing ? '🎵' : '🔇';
      musicBtn.title = musicFailedAll
        ? 'Файл story.mp3 не найден в assets/ или play/sounds/'
        : (playing ? 'Музыка маяка играет (нажми, чтобы выключить)' : 'Включить музыку маяка');
    }
    if (musicDrawerBtn) {
      musicDrawerBtn.textContent = playing ? '🎵 Музыка маяка: ВКЛ' : '🔇 Музыка маяка: ВЫКЛ';
    }
  }

  function tryPlayMusic(instant = false) {
    if (musicFailedAll || userPausedMusic) {
      updateMusicUI();
      return;
    }
    try {
      if (bgMusic.paused) {
        try { bgMusic.volume = instant ? targetMusicVol : 0.03; } catch {}
        const p = bgMusic.play();
        if (p && p.then) {
          p.then(() => {
            if (!instant) fadeMusicTo(targetMusicVol);
            updateMusicUI();
            detachGestureUnlock();
          }).catch(() => {
            updateMusicUI();
          });
        } else {
          if (!instant) fadeMusicTo(targetMusicVol);
          updateMusicUI();
          detachGestureUnlock();
        }
      } else {
        updateMusicUI();
      }
    } catch {
      updateMusicUI();
    }
  }

  function pauseMusic(byUser = true) {
    if (byUser) userPausedMusic = true;
    if (bgMusic.paused) {
      updateMusicUI();
      return;
    }
    fadeMusicTo(0, () => {
      bgMusic.pause();
      updateMusicUI();
    });
  }

  function toggleMusic() {
    if (musicFailedAll) return;
    if (!bgMusic.paused) {
      pauseMusic(true);
    } else {
      userPausedMusic = false;
      pillDismissed = false;
      tryPlayMusic(false);
    }
  }

  if (musicBtn) musicBtn.addEventListener('click', toggleMusic);
  if (musicDrawerBtn) musicDrawerBtn.addEventListener('click', toggleMusic);
  if (unlockPill) {
    unlockPill.addEventListener('click', e => {
      if (e.target === unlockDismiss) {
        e.stopPropagation();
        pillDismissed = true;
        userPausedMusic = true;
        updateMusicUI();
        return;
      }
      userPausedMusic = false;
      tryPlayMusic(false);
    });
  }

  function onFirstGesture(e) {
    if (e.target && e.target.closest && e.target.closest('#music-pill-close, #music-toggle, #drawer-music-toggle, #play-video-btn, .play-circle-btn')) {
      return;
    }
    if (!userPausedMusic && !musicFailedAll && bgMusic.paused) {
      tryPlayMusic(false);
    }
  }

  function detachGestureUnlock() {
    window.removeEventListener('pointerdown', onFirstGesture);
    window.removeEventListener('keydown', onFirstGesture);
  }

  window.addEventListener('pointerdown', onFirstGesture, { passive: true });
  window.addEventListener('keydown', onFirstGesture, { passive: true });

  // При сворачивании вкладки на телефоне — ставим на паузу, при возврате — продолжаем
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!bgMusic.paused) bgMusic.pause();
    } else if (!userPausedMusic && !musicFailedAll) {
      tryPlayMusic(true);
    }
  });

  tryPlayMusic(false);

  // === МОБИЛЬНОЕ МЕНЮ ===
  const burgerBtn = document.getElementById('burger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      playTone(460, 0.05, 'triangle', 0.04);
    });
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // === ФОНОВЫЕ ИСКРЫ И МЯГКИЙ ЛУЧ МАЯКА ===
  (function initHeroParticles() {
    const c = document.getElementById('hero-particles');
    if (!c || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = c.getContext('2d');
    let w = 0, h = 0;
    const motes = [];

    function resize() {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    for (let i = 0; i < 38; i++) {
      motes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.18 - Math.random() * 0.42,
        ph: Math.random() * Math.PI * 2
      });
    }

    function tick(now) {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      // Очень деликатный тёплый луч маяка вверху справа
      const lx = w * 0.78, ly = h * 0.16;
      const ang = Math.PI + Math.sin(t * 0.32) * 0.25;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang);
      const beam = ctx.createLinearGradient(0, 0, w * 0.75, 0);
      beam.addColorStop(0, 'rgba(255, 224, 130, 0.075)');
      beam.addColorStop(1, 'rgba(255, 224, 130, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.lineTo(w * 0.75, -135);
      ctx.lineTo(w * 0.75, 135);
      ctx.lineTo(0, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      motes.forEach(m => {
        m.x += m.vx + Math.sin(t + m.ph) * 0.12;
        m.y += m.vy;
        if (m.y < -10) { m.y = h + 10; m.x = Math.random() * w; }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        const a = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.ph));
        ctx.fillStyle = `rgba(255, 226, 145, ${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  // === ПЕРЕКЛЮЧАТЕЛЬ ИСТОРИИ В ЗАПИСКЕ ===
  const stories = CFG.stories || [];
  const noteCard = document.getElementById('paper-note-card');
  document.querySelectorAll('.stab').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.story);
      const st = stories[idx];
      if (!st) return;
      document.querySelectorAll('.stab').forEach(b => b.classList.toggle('active', b === btn));
      document.getElementById('story-note-title').textContent = st.title;
      document.getElementById('story-note-tag').textContent = st.tag;
      document.getElementById('story-note-p1').textContent = st.p1;
      document.getElementById('story-note-p2').textContent = st.p2;
      if (noteCard) {
        noteCard.classList.remove('animating');
        void noteCard.offsetWidth;
        noteCard.classList.add('animating');
      }
      playTone(420, 0.1, 'triangle', 0.04, 300);
    });
  });

  // === ПЕРЕКЛЮЧАТЕЛЬ ДВУХ МИРОВ ГЕЙМПЛЕЯ ===
  document.querySelectorAll('.wtab').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.world;
      document.querySelectorAll('.wtab').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.world-panel').forEach(p => {
        p.classList.toggle('active', p.id === `world-${target}`);
      });
      playTone(520, 0.07, 'sine', 0.045, 680);
    });
  });

  // === ИНТЕРАКТИВНЫЙ МИНИ-ГОБЕЛЕН (ОЖИВЛЕНИЕ БИСЕРОМ) ===
  (function initMiniGobelen() {
    const mc = document.getElementById('mini-gobelen');
    if (!mc) return;
    const ctx = mc.getContext('2d');
    const countEl = document.getElementById('demo-bead-count');
    const msgEl = document.getElementById('demo-status-msg');
    const btnNext = document.getElementById('demo-stitch-next');
    const btnReset = document.getElementById('demo-reset');

    const img = new Image();
    const imgCands = ['assets/gobelen1.jpg', 'play/images/gobelen1.jpg', 'assets/play.jpg', 'play/images/play.jpg'];
    let imgIdx = 0;
    img.onerror = () => {
      imgIdx++;
      if (imgIdx < imgCands.length) img.src = imgCands[imgIdx];
    };
    img.src = imgCands[0];

    // Точные координаты бусин из gobelen1.jpg (пространство 450x300, масштаб x2)
    const SPOTS = [
      { x: 261, y: 92,  kind: 'lens',   label: 'Линза маяка',  color: '#ff9436', angle: -180, scale: 1.25 },
      { x: 318, y: 80,  kind: 'moon',   label: 'Полумесяц',    color: '#fff2b2', scale: 2.0 },
      { x: 97,  y: 59,  kind: 'star',   label: 'Путеводная звезда', color: '#ffe875', scale: 1.0 },
      { x: 215, y: 161, kind: 'waves',  label: 'Морские волны', color: '#70d6ff', scale: 1.15 },
      { x: 285, y: 194, kind: 'hearth', label: 'Тёплое окно',   color: '#ff9436', scale: 0.85 }
    ];

    let placed = new Set();
    let sparks = [];
    let wave = null;

    function updateCounter() {
      if (countEl) countEl.textContent = `${placed.size} / ${SPOTS.length}`;
      if (btnNext) btnNext.disabled = placed.size >= SPOTS.length;
      if (msgEl) {
        if (placed.size === 0) {
          msgEl.textContent = 'Осталось вшить 5 сияющих бусин — нажми на мигающие точки на гобелене!';
        } else if (placed.size < SPOTS.length) {
          msgEl.textContent = `✦ Отлично! Осталось вшить: ${SPOTS.length - placed.size}`;
        } else {
          msgEl.textContent = '✨ Все 5 бусин на месте — маяк ожил! Так в игре загораются все 9 гобеленов.';
        }
      }
    }

    function stitchSpot(idx) {
      if (placed.has(idx)) return;
      placed.add(idx);
      const sp = SPOTS[idx];
      sparks.push({ type: 'ring', x: sp.x, y: sp.y, r: 6, life: 1, col: sp.color });
      for (let i = 0; i < 20; i++) {
        const a = (Math.PI * 2 * i) / 20 + Math.random() * 0.2;
        const spd = 1.2 + Math.random() * 2.5;
        sparks.push({ type: 'dot', x: sp.x, y: sp.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, col: i % 2 ? '#fff' : sp.color });
      }
      playTone(840 + idx * 55, 0.12, 'sine', 0.06, 1220);

      if (placed.size === SPOTS.length) {
        wave = { start: performance.now(), duration: 1500, x0: sp.x, y0: sp.y };
        setTimeout(() => playTone(1046, 0.24, 'sine', 0.07), 120);
      }
      updateCounter();
    }

    if (btnNext) {
      btnNext.addEventListener('click', () => {
        for (let i = 0; i < SPOTS.length; i++) {
          if (!placed.has(i)) { stitchSpot(i); break; }
        }
      });
    }
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        placed.clear();
        wave = null;
        playTone(300, 0.08, 'triangle', 0.04, 210);
        updateCounter();
      });
    }

    mc.addEventListener('click', e => {
      const r = mc.getBoundingClientRect();
      const mx = (e.clientX - r.left) * (450 / r.width);
      const my = (e.clientY - r.top) * (300 / r.height);
      for (let i = 0; i < SPOTS.length; i++) {
        if (!placed.has(i) && Math.hypot(mx - SPOTS[i].x, my - SPOTS[i].y) < 30) {
          stitchSpot(i);
          return;
        }
      }
    });

    function drawStar(x, y, r, alpha, col) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
      ctx.restore();
    }

    function drawLoop(now) {
      const t = now * 0.001;
      const W = 450, H = 300;
      ctx.save();
      ctx.setTransform(2, 0, 0, 2, 0, 0);

      if (img.complete && img.naturalWidth > 0) {
        ctx.drawImage(img, 0, 0, W, H);
      } else {
        ctx.fillStyle = '#140f0c';
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#6a503a';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, W - 16, H - 16);
      }

      // Эффекты вшитых бусин
      SPOTS.forEach((sp, idx) => {
        if (!placed.has(idx)) return;
        const sc = sp.scale || 1;
        if (sp.kind === 'lens') {
          const ang = (sp.angle * Math.PI) / 180 + Math.sin(t * 1.1) * 0.11;
          ctx.save();
          ctx.translate(sp.x, sp.y);
          ctx.rotate(ang);
          const lg = ctx.createLinearGradient(0, 0, 220, 0);
          lg.addColorStop(0, 'rgba(255, 220, 120, 0.58)');
          lg.addColorStop(1, 'rgba(255, 220, 120, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.moveTo(0, -5);
          ctx.lineTo(220, -45);
          ctx.lineTo(220, 45);
          ctx.lineTo(0, 5);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          drawStar(sp.x, sp.y, 12 + Math.sin(t * 5) * 3, 0.9, '#fff5c4');
        } else if (sp.kind === 'moon') {
          const a = 0.36 + 0.18 * Math.sin(t * 2.1);
          const rg = ctx.createRadialGradient(sp.x, sp.y, 6, sp.x, sp.y, 48);
          rg.addColorStop(0, `rgba(255, 240, 175, ${a})`);
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 48, 0, Math.PI * 2);
          ctx.fill();
          drawStar(sp.x - 16, sp.y - 10, 6 + Math.sin(t * 3) * 2, 0.8, '#fff7cc');
        } else if (sp.kind === 'waves') {
          for (let w = -1; w <= 1; w++) {
            const wy = sp.y + w * 7;
            const wx = sp.x - 24 + Math.sin(t * 2.4 + w) * 6;
            ctx.strokeStyle = `rgba(120, 225, 255, ${0.48 + 0.25 * Math.sin(t * 3 + w)})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(wx, wy);
            ctx.quadraticCurveTo(wx + 15, wy - 4, wx + 30, wy);
            ctx.quadraticCurveTo(wx + 40, wy + 3, wx + 48, wy);
            ctx.stroke();
          }
        } else if (sp.kind === 'hearth') {
          const f = 0.88 + 0.12 * Math.sin(t * 5);
          const rg = ctx.createRadialGradient(sp.x, sp.y, 1, sp.x, sp.y, 26 * f);
          rg.addColorStop(0, 'rgba(255, 165, 55, 0.78)');
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 26 * f, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const ph = t * 2.6 + idx;
          const rg = ctx.createRadialGradient(sp.x, sp.y, 2, sp.x, sp.y, 26);
          rg.addColorStop(0, 'rgba(255, 236, 130, 0.62)');
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 26, 0, Math.PI * 2);
          ctx.fill();
          drawStar(sp.x, sp.y, 11 + 3 * Math.sin(ph), 0.8 + 0.2 * Math.sin(ph), '#fff8cf');
        }
      });

      // Незаполненные мигающие кружки
      SPOTS.forEach((sp, idx) => {
        if (placed.has(idx)) {
          if (sp.kind === 'star' || placed.size < SPOTS.length) {
            ctx.fillStyle = sp.color;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 4.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          return;
        }
        const p = 0.6 + 0.4 * Math.sin(t * 5 + idx);
        const r = 12 + Math.sin(t * 5 + idx) * 2;
        ctx.strokeStyle = 'rgba(10, 8, 6, 0.85)';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 224, 110, ${p})`;
        ctx.lineWidth = 2.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        drawStar(sp.x, sp.y, 6, p, '#ffe79e');
      });

      // Волна света при сборе всех 5
      if (wave) {
        const p = (now - wave.start) / wave.duration;
        if (p >= 1) wave = null;
        else {
          const rad = 14 + (1 - Math.pow(1 - p, 2)) * 520;
          const fade = Math.sin(p * Math.PI);
          const rg = ctx.createRadialGradient(wave.x0, wave.y0, Math.max(1, rad - 50), wave.x0, wave.y0, rad + 18);
          rg.addColorStop(0, 'rgba(255,255,255,0)');
          rg.addColorStop(0.6, `rgba(255, 232, 140, ${0.48 * fade})`);
          rg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = rg;
          ctx.fillRect(0, 0, W, H);
        }
      }

      // Искры
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        if (s.type === 'ring') {
          s.r += 1.5;
          s.life -= 0.032;
          ctx.strokeStyle = s.col;
          ctx.globalAlpha = Math.max(0, s.life);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.globalAlpha = 1;
        } else {
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.028;
          ctx.fillStyle = s.col;
          ctx.globalAlpha = Math.max(0, s.life);
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        if (s.life <= 0) sparks.splice(i, 1);
      }

      ctx.restore();
      requestAnimationFrame(drawLoop);
    }

    updateCounter();
    requestAnimationFrame(drawLoop);
  })();

  // === YOUTUBE ОБУЧЕНИЕ ===
  (function initVideo() {
    const playBtn = document.getElementById('play-video-btn');
    const poster = document.getElementById('video-poster');
    const slot = document.getElementById('video-embed-slot');
    const ytId = CFG.youtubeId || 'GgxnYAGOKqE';
    const ytUrl = CFG.youtubeUrl || `https://youtu.be/${ytId}`;

    if (playBtn && poster && slot) {
      playBtn.addEventListener('click', () => {
        pauseMusic(true);
        playTone(540, 0.1, 'sine', 0.05, 760);
        // При локальном открытии через file:// YouTube может блокировать embed — открываем прямо на YouTube
        if (window.location.protocol === 'file:') {
          window.open(ytUrl, '_blank', 'noopener');
          return;
        }
        poster.style.display = 'none';
        slot.classList.add('active');
        slot.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0" title="Обучение игре Смотритель Маяка" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      });
    }
  })();

  // === ГАЛЕРЕЯ СКРИНШОТОВ + ЛАЙТБОКС ===
  (function initGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    const items = CFG.gallery || [];
    const activeItems = [];

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'gcard';
      card.dataset.cat = item.cat;

      const img = document.createElement('img');
      img.alt = item.title;
      img.loading = 'lazy';

      const cap = document.createElement('div');
      cap.className = 'gcard-cap';
      cap.innerHTML = `<strong>${item.title}</strong><small>${item.sub || ''}</small>`;

      card.appendChild(img);
      card.appendChild(cap);
      grid.appendChild(card);

      img.addEventListener('load', () => {
        item._resolvedSrc = img.src;
      });

      loadSmartImg(img, item.srcs || [], () => {
        card.remove();
      });
      card.addEventListener('click', () => {
        const visible = getVisibleItems();
        const idx = visible.indexOf(item);
        openLightbox(visible, idx >= 0 ? idx : 0);
      });
    });

    function getVisibleItems() {
      const cur = document.querySelector('.gfilter.active')?.dataset.filter || 'all';
      return items.filter(it => it._resolvedSrc && (cur === 'all' || it.cat === cur));
    }
    document.querySelectorAll('.gfilter').forEach(btn => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        document.querySelectorAll('.gfilter').forEach(b => b.classList.toggle('active', b === btn));
        grid.querySelectorAll('.gcard').forEach(card => {
          const show = (f === 'all' || card.dataset.cat === f);
          card.style.display = show ? '' : 'none';
        });
        playTone(480, 0.05, 'triangle', 0.04);
      });
    });

    // Лайтбокс
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lb-img');
    const lbCap = document.getElementById('lb-caption');
    let lbList = [], lbIdx = 0;

    function showLb(idx) {
      if (!lbList.length) return;
      lbIdx = (idx + lbList.length) % lbList.length;
      const it = lbList[lbIdx];
      lbImg.src = it._resolvedSrc || (it.srcs && it.srcs[0]) || '';
      lbCap.textContent = `${it.title}${it.sub ? ' — ' + it.sub : ''}`;
    }

    function openLightbox(list, idx) {
      lbList = list;
      showLb(idx);
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      playTone(540, 0.07, 'sine', 0.04, 720);
    }

    function closeLightbox() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
    }

    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => showLb(lbIdx - 1));
    document.getElementById('lb-next').addEventListener('click', () => showLb(lbIdx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    window.addEventListener('keydown', e => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLb(lbIdx - 1);
      if (e.key === 'ArrowRight') showLb(lbIdx + 1);
    });
  })();

  // === АВТООБНОВЛЕНИЕ СКАЧИВАНИЯ И CHANGELOG ИЗ GITHUB RELEASES ===
  (function initGitHubReleases() {
    let owner = (CFG.githubOwner || 'AUTO').trim();
    let repo = (CFG.githubRepo || 'AUTO').trim();

    // Автоопределение owner/repo на GitHub Pages (*.github.io/repo-name/)
    if (owner === 'AUTO' || repo === 'AUTO') {
      const host = window.location.hostname;
      if (host.endsWith('.github.io')) {
        owner = host.replace('.github.io', '');
        const parts = window.location.pathname.split('/').filter(Boolean);
        if (parts.length > 0) repo = parts[0];
      }
    }

    const apkBtn = document.getElementById('apk-dl-btn');
    const apkBadge = document.getElementById('apk-ver-badge');
    const apkMeta = document.getElementById('apk-meta');
    const pcBtn = document.getElementById('pc-dl-btn');
    const pcBadge = document.getElementById('pc-ver-badge');
    const pcMeta = document.getElementById('pc-meta');
    const navTag = document.getElementById('nav-version-tag');
    const heroVer = document.getElementById('hero-dl-ver');
    const heroBadge = document.getElementById('hero-release-badge');
    const relTitle = document.getElementById('release-title');
    const relDate = document.getElementById('release-date');
    const relNotes = document.getElementById('release-notes');
    const relHist = document.getElementById('release-history');
    const allRelLink = document.getElementById('all-releases-link');
    const footerGh = document.getElementById('footer-gh-link');

    function escapeHtml(str) {
      return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    // Безопасный лёгкий парсер описания релиза из GitHub Markdown
    function formatReleaseNotes(md) {
      if (!md || !md.trim()) return '<p>Обновление игры: исправления и улучшения.</p>';
      const lines = escapeHtml(md).split(/\r?\n/);
      let html = '';
      let inList = false;

      const inlineFmt = t => t
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.+?)`/g, '<code>$1</code>');

      lines.forEach(line => {
        const trimmed = line.trim();
        if (!trimmed) {
          if (inList) { html += '</ul>'; inList = false; }
          return;
        }
        if (/^[-*•]\s+/.test(trimmed)) {
          if (!inList) { html += '<ul>'; inList = true; }
          html += `<li>${inlineFmt(trimmed.replace(/^[-*•]\s+/, ''))}</li>`;
        } else if (/^#{1,3}\s+/.test(trimmed)) {
          if (inList) { html += '</ul>'; inList = false; }
          html += `<p style="color:var(--gold-light);font-weight:700;margin:10px 0 4px;">${inlineFmt(trimmed.replace(/^#{1,3}\s+/, ''))}</p>`;
        } else {
          if (inList) { html += '</ul>'; inList = false; }
          html += `<p style="margin:4px 0;">${inlineFmt(trimmed)}</p>`;
        }
      });
      if (inList) html += '</ul>';
      return html;
    }

    function fmtSize(bytes) {
      if (!bytes) return '';
      return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
    }

    function fmtDate(iso) {
      try {
        return new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
      } catch {
        return '';
      }
    }

    function applyFallback(reasonText) {
      const ver = CFG.fallbackVersion || 'v1.0';
      if (navTag) navTag.textContent = ver;
      if (heroVer) heroVer.textContent = ver;
      if (apkBadge) apkBadge.textContent = ver;
      if (apkMeta) apkMeta.textContent = reasonText;
      if (relTitle) relTitle.textContent = `📜 Версия ${ver}`;
      if (relDate) relDate.textContent = 'Актуальная веб-версия готова к запуску в браузере';
      if (relNotes) relNotes.innerHTML = formatReleaseNotes(CFG.fallbackNotes || '');
    }

    if (!owner || owner === 'AUTO' || !repo || repo === 'AUTO') {
      applyFallback('Укажите githubOwner и githubRepo в js/config.js');
      return;
    }

    const repoUrl = `https://github.com/${owner}/${repo}`;
    const releasesPageUrl = `${repoUrl}/releases`;
    if (allRelLink) allRelLink.href = releasesPageUrl;
    if (footerGh) footerGh.href = releasesPageUrl;

    function renderReleases(releases) {
      if (!Array.isArray(releases) || releases.length === 0) {
        if (pcBtn) pcBtn.href = releasesPageUrl;
        applyFallback('Релизы пока не опубликованы — играйте в веб-версию!');
        return;
      }

      const latest = releases.find(r => !r.draft && !r.prerelease) || releases[0];
      const tag = latest.tag_name || latest.name || 'v1.0';
      const dateStr = fmtDate(latest.published_at || latest.created_at);

      if (navTag) navTag.textContent = tag;
      if (heroVer) heroVer.textContent = tag;
      if (heroBadge) heroBadge.textContent = `Версия ${tag} • Можно играть онлайн или скачать`;
      if (relTitle) relTitle.textContent = `📜 Обновление ${tag}${latest.name && latest.name !== tag ? ' — ' + latest.name : ''}`;
      if (relDate) relDate.textContent = dateStr ? `Опубликовано ${dateStr}` : 'Последний релиз на GitHub';
      if (relNotes) relNotes.innerHTML = formatReleaseNotes(latest.body);

      const assets = Array.isArray(latest.assets) ? latest.assets : [];
      const apkAsset = assets.find(a => /\.apk$/i.test(a.name)) || assets.find(a => /\.aab$/i.test(a.name));
      const pcAsset = assets.find(a => /\.(exe|msi|zip|7z|dmg|appimage)$/i.test(a.name) && !/source/i.test(a.name));

      if (apkAsset && apkBtn) {
        apkBtn.href = apkAsset.browser_download_url;
        apkBtn.classList.remove('disabled');
        apkBtn.textContent = `⬇ Скачать ${apkAsset.name}`;
        if (apkBadge) apkBadge.textContent = `${tag} • ${fmtSize(apkAsset.size)}`;
        if (apkMeta) apkMeta.textContent = `Скачиваний: ${apkAsset.download_count || 0} • Прямая ссылка GitHub`;
      } else if (apkBtn) {
        apkBtn.href = latest.html_url || releasesPageUrl;
        apkBtn.classList.remove('disabled');
        apkBtn.textContent = '📦 Перейти к релизу на GitHub';
        if (apkBadge) apkBadge.textContent = tag;
        if (apkMeta) apkMeta.textContent = 'Прикрепи .apk к релизу на GitHub — ссылка появится здесь';
      }

      if (pcAsset && pcBtn) {
        pcBtn.href = pcAsset.browser_download_url;
        pcBtn.textContent = `⬇ Скачать ${pcAsset.name}`;
        if (pcBadge) pcBadge.textContent = `${tag} • ${fmtSize(pcAsset.size)}`;
        if (pcMeta) pcMeta.textContent = `Скачиваний: ${pcAsset.download_count || 0}`;
      } else if (pcBtn) {
        pcBtn.href = latest.html_url || releasesPageUrl;
        if (pcBadge) pcBadge.textContent = tag;
        if (pcMeta) pcMeta.textContent = 'Все файлы и исходники в GitHub Releases';
      }

      if (relHist && releases.length > 1) {
        relHist.innerHTML = '<span style="font-size:12px;color:var(--muted);align-self:center;">Предыдущие версии:</span>' +
          releases.slice(0, 5).map(r =>
            `<a class="rel-chip" href="${r.html_url}" target="_blank" rel="noopener">${escapeHtml(r.tag_name || r.name)} (${fmtDate(r.published_at)})</a>`
          ).join('');
      }
    }

    const cacheKey = `gh_rel_cache_${owner}_${repo}`;
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cached && (Date.now() - cached.ts < 10 * 60 * 1000)) {
        renderReleases(cached.data);
        return;
      }
    } catch {}

    fetch(`https://api.github.com/repos/${owner}/${repo}/releases?per_page=5`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        try { localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data })); } catch {}
        renderReleases(data);
      })
      .catch(() => {
        if (pcBtn) pcBtn.href = releasesPageUrl;
        if (apkBtn) { apkBtn.href = releasesPageUrl; apkBtn.classList.remove('disabled'); }
        applyFallback('Не удалось загрузить GitHub API (или релизов ещё нет)');
      });
  })();
})();