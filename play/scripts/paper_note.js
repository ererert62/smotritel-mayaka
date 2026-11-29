// Единый компонент старой записки, сложенной в 4 раза (для index.html и masterskaya.html)
(function () {
  if (window.PaperNote) return;

  const OPEN_MS = 900;   // Средняя плавная скорость разворачивания
  const CLOSE_MS = 460;  // Аккуратное складывание обратно
  const FONT_SCALE_KEY = 'pn_font_scale_v1';
  const MIN_FONT_SCALE = 0.65;
  const MAX_FONT_SCALE = 1.65;
  const FONT_STEP = 0.1;

  const DEFAULT_STORY_NOTES = {
    atticIntro: {
      title: '📜 Чердак маяка — Найденная записка',
      text: '«На чердаке дедушкиного маяка ты обнаружила старый сундук, а внутри — отдельные части гобеленов...»\n«Но почему они разорваны? Может, сложив и сшив их, я смогу узнать их историю?»'
    },
    atticEnding: {
      title: '📜 Чердак маяка — После гобеленов',
      text: '«Жаль, но история на гобеленах не дала нам ответов на всё, что произошло здесь...»\n«Надо посмотреть — может, что-то найдётся на чердаке ещё?»'
    }
  };

  const DEFAULT_DRESS_TEXTS = {
    dress1: {
      noteTitle: '📜 Старая записка в выкройке...',
      noteShelf: '«Холодными зимними вечерами мне нравилось шить что-то необычное. Когда за окном гуляла метель, я достала из старого шкафа заветные лекала и начала кроить новое платье...»',
      noteCut: '«Шесть выкроек легли на льняную ткань. Её грубое плетение пахло травами и солнцем — будто лето само попросилось в этот зимний вечер...»',
      noteSew: '«Стежок за стежком рукава, манжеты и широкая юбка соединились воедино. Но наряду ещё не хватало яркой души — красных нитей и узоров...»',
      noteEmb: '«Воротник, алые цветы на рукавах и плетёный пояс завершили работу. Это платье я сошью к самой важной встрече — чтобы даже в лютую стужу оно согревало сердце.»',
      decorNoteTitle: '🌹 Отдельная записка в шкатулке...',
      decorNote1: '«Среди прочих тканей нашлась красивая роза ручной работы и старинная брошь — их я тоже пришью. Куда же их лучше пришить?»',
      decorNote2: '«А если добавить россыпь разноцветного блестящего бисера — каждый стежок заиграет на свету, как утренний иней...»',
      decorNoteHint: 'Перетащи розу, брошь или бисер на платье и нажми «🪡 Вшить бисер» / «Пришить». Чтобы переделать, выбери элемент и нажми 🗑!',
      storyShelf: 'Нажми на мигающее лекало платья!',
      storyBlueprint: 'Изучи чертёж и нажми «✂ Раскроить»!',
      storyDecor: 'Перетащи бисер, розу и брошь на платье, затем утверди наряд!',
      storyConfirmed: 'Наряд утверждён! Нажми «📦 Вернуться к полке →»!'
    },
    dress2: {
      title: 'Наряд II (соседнее лекало)',
      blueprintImg: 'images/чертёж2.png',
      storyShelf: 'На полке замигало соседнее лекало! Нажми на него.',
      shelfPullText: 'Соседнее лекало выскользнуло из-под ножниц и ленты...',
      noteTitle: '📜 Записка в соседнем лекале...',
      noteIntro: '«За выкройкой платья пряталось ещё одно старинное лекало — соседнее. Его мягкие линии обещали совершенно новый наряд...»',
      blueprintDesc: 'Чертёж второго наряда открыт. Когда выкройки и детали будут добавлены, отсюда начнётся его раскрой!'
    }
  };

  let backdrop = null;
  let animRaf = null;
  let isOpenFlag = false;
  let isClosing = false;
  let openedAt = 0;
  let audioCtx = null;
  let tornBorderSvgStr = '';
  let curOpts = null;
  let curPageIdx = 0;
  let fontScale = 1.0;

  try {
    const saved = parseFloat(localStorage.getItem(FONT_SCALE_KEY));
    if (!isNaN(saved) && saved >= MIN_FONT_SCALE && saved <= MAX_FONT_SCALE) {
      fontScale = Math.round(saved * 100) / 100;
    }
  } catch {}

  function seededRand(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function textToParagraphsHtml(text, cls = '') {
    if (!text) return '';
    const classAttr = cls ? `paper-line ${cls}` : 'paper-line';
    return String(text)
      .split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => `<p class="${classAttr}">${line}</p>`)
      .join('');
  }

  function injectStyles() {
    if (document.getElementById('pn-styles')) return;
    const st = document.createElement('style');
    st.id = 'pn-styles';
    st.textContent = `
      .pn-svg-defs { position:fixed; width:0; height:0; pointer-events:none; opacity:0; }
      .pn-backdrop {
        position:fixed; inset:0; z-index:68; display:none;
        align-items:center; justify-content:center; padding:clamp(4px, 1.2dvh, 10px);
        background:rgba(8, 6, 4, 0.85); backdrop-filter:blur(6px);
      }
      .pn-backdrop.show { display:flex; }
      .pn-stage {
        position:relative;
        width:min(97vw, 1080px);
        height:min(94dvh, 720px);
        perspective:1700px;
      }
      .pn-table-shadow {
        position:absolute; inset:4% 2% -2%; pointer-events:none;
        background:radial-gradient(ellipse at center, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0) 76%);
        filter:blur(18px);
      }
      .pn-rig {
        position:absolute; inset:0; transform-style:preserve-3d;
        pointer-events:none; will-change:transform;
      }
      .pn-half-left { position:absolute; left:0; top:0; width:50%; height:100%; transform-style:preserve-3d; }
      .pn-hinge-right {
        position:absolute; left:50%; top:0; width:50%; height:100%;
        transform-origin:left center; transform-style:preserve-3d; will-change:transform;
      }
      .pn-quad-top { position:absolute; left:0; top:0; width:100%; height:50%; transform-style:preserve-3d; }
      .pn-hinge-bottom {
        position:absolute; left:0; top:50%; width:100%; height:50%;
        transform-origin:top center; transform-style:preserve-3d; will-change:transform;
      }
      .pn-face {
        position:absolute; inset:0; overflow:hidden;
        backface-visibility:hidden; -webkit-backface-visibility:hidden;
      }
      .pn-face-back { transform:rotateY(180deg); }
      .pn-hinge-bottom > .pn-face-back { transform:rotateX(180deg); }
      .pn-fold-shade { position:absolute; inset:0; pointer-events:none; z-index:8; background:#000; opacity:0; }

      .pn-slice { position:absolute; width:200%; height:200%; }
      .pn-slice-tl { left:0; top:0; }
      .pn-slice-tr { left:-100%; top:0; }
      .pn-slice-bl { left:0; top:-100%; }
      .pn-slice-br { left:-100%; top:-100%; }

      .pn-live-wrap {
        position:absolute; inset:0; display:none;
        filter:drop-shadow(0 24px 36px rgba(0,0,0,0.9));
      }
      .pn-live-wrap.show { display:block; }

      .pn-old-sheet {
        position:relative; width:100%; height:100%;
        clip-path:url(#pn-torn-clip);
        background-color:#dfcaa0;
        background-image:
          var(--pn-paper-tex, none),
          radial-gradient(ellipse at 50% 45%, rgba(255,248,224,0.45) 0%, rgba(182,138,76,0.25) 68%, rgba(102,65,25,0.58) 100%);
        background-size:460px 460px, 100% 100%;
        color:#2b1a0c; display:flex; flex-direction:column;
        padding:clamp(10px, 2.2dvh, 24px) clamp(14px, 3vw, 38px);
      }
      .pn-old-sheet-back {
        position:relative; width:100%; height:100%;
        clip-path:url(#pn-torn-clip);
        background-color:#cdb383;
        background-image:
          var(--pn-paper-tex, none),
          radial-gradient(ellipse at center, rgba(245,230,195,0.28) 0%, rgba(110,72,28,0.62) 100%);
        background-size:460px 460px, 100% 100%;
      }
      .pn-old-sheet-back::after {
        content:''; position:absolute; inset:0; pointer-events:none;
        background:
          linear-gradient(125deg, transparent 42%, rgba(80,45,15,0.12) 49%, rgba(255,245,215,0.22) 50%, transparent 56%),
          linear-gradient(55deg, transparent 60%, rgba(80,45,15,0.10) 66%, transparent 72%);
      }
      .pn-torn-edge-svg { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; z-index:5; }
      .pn-crease-h, .pn-crease-v { position:absolute; pointer-events:none; z-index:4; }
      .pn-crease-h {
        left:0; right:0; top:calc(50% - 4px); height:9px;
        background:linear-gradient(180deg, rgba(85,48,16,0) 0%, rgba(85,48,16,0.28) 44%, rgba(255,248,224,0.48) 54%, rgba(85,48,16,0.14) 70%, rgba(85,48,16,0) 100%);
      }
      .pn-crease-v {
        top:0; bottom:0; left:calc(50% - 4px); width:9px;
        background:linear-gradient(90deg, rgba(85,48,16,0) 0%, rgba(85,48,16,0.26) 44%, rgba(255,248,224,0.45) 54%, rgba(85,48,16,0.12) 70%, rgba(85,48,16,0) 100%);
      }
      .pn-crease-wear {
        position:absolute; left:calc(50% - 24px); top:calc(50% - 24px);
        width:48px; height:48px; pointer-events:none; z-index:4;
        background:radial-gradient(circle, rgba(115,72,28,0.24) 0%, rgba(115,72,28,0) 70%);
      }

      .pn-content {
        position:relative; z-index:3; display:flex; flex-direction:column;
        gap:clamp(4px, 1dvh, 8px); height:100%; min-height:0;
      }

      .pn-header {
        display:flex; align-items:center; justify-content:space-between;
        gap:6px; flex-wrap:wrap; flex-shrink:0;
        border-bottom:1.5px dashed rgba(102,65,24,0.38);
        padding-bottom:clamp(3px, 0.8dvh, 6px);
      }
      .pn-title {
        margin:0; font-family:Georgia, serif; font-style:italic;
        font-size:clamp(14px, 2.2vw, 22px); line-height:1.15; color:#542c0c;
        text-shadow:0 1px 0 rgba(255,248,225,0.55);
        min-width:0; flex:1 1 200px;
      }
      .pn-top-tools {
        display:flex; align-items:center; gap:clamp(4px, 0.7vw, 7px);
        flex-shrink:0; margin-left:auto;
      }
      .pn-tool-grp { display:flex; align-items:center; gap:4px; }
      .pn-divider { width:1px; height:18px; background:rgba(102,65,24,0.28); margin:0 1px; }

      .pn-mini-btn {
        background:rgba(210,178,124,0.90); color:#361e09; border:1.5px solid #866235;
        font-weight:700; padding:clamp(3px, 0.7dvh, 5px) clamp(7px, 1.2vw, 11px);
        font-size:clamp(11.5px, 1.5vw, 13.5px); border-radius:7px; line-height:1.15;
        white-space:nowrap;
      }
      .pn-mini-btn:hover:not(:disabled) { background:#e3c794; }
      .pn-mini-btn:disabled { opacity:.38; cursor:not-allowed; }
      .pn-mini-btn.scroll-cue {
        background:linear-gradient(180deg,#e6b44c,#c98c24); color:#241304;
        border-color:#7d5110; box-shadow:0 0 10px rgba(210,145,35,.55);
      }
      .pn-counter {
        font-family:Georgia, serif; font-weight:700;
        font-size:clamp(12px, 1.5vw, 14.5px); color:#543211;
        padding:0 3px; white-space:nowrap;
      }

      .pn-scroll { flex:1; min-height:0; overflow-y:auto; padding-right:8px; scroll-behavior:smooth; }
      .pn-scroll::-webkit-scrollbar { width:8px; }
      .pn-scroll::-webkit-scrollbar-thumb { background:rgba(130,92,46,0.55); border-radius:6px; }
      .pn-scroll .paper-line {
        font-family:Georgia, serif;
        font-size:calc(clamp(14px, 1.9vw, 20px) * var(--pn-font-scale, 1));
        line-height:1.44;
        margin:0 0 0.55em;
        color:#2b1a0c;
      }
      .pn-scroll .paper-line:last-child { margin-bottom:2px; }
      .pn-scroll .paper-line.quote { font-style:italic; color:#583512; }
      .pn-scroll .paper-line.epi { font-weight:600; border-top:1px dashed rgba(102,65,24,0.34); padding-top:8px; }
      .pn-scroll .paper-line.secret-line { background:rgba(255,235,155,0.48); border-left:4px solid #b5651d; padding:6px 11px; border-radius:5px; font-weight:600; color:#4a2508; }
      .pn-scroll .paper-line.new-line { background:rgba(255,235,155,0.40); border-left:4px solid #b5651d; padding:6px 10px; border-radius:4px; }
      .pn-scroll .paper-line.locked { color:#7a6042; font-style:italic; opacity:.85; }

      .pn-footer {
        display:flex; align-items:center; justify-content:space-between;
        gap:8px; flex-wrap:wrap; flex-shrink:0;
        border-top:1px dashed rgba(102,65,24,0.28);
        padding-top:clamp(3px, 0.8dvh, 6px);
      }
      .pn-page-nav { display:flex; align-items:center; gap:5px; }
      .pn-footer-actions { display:flex; align-items:center; justify-content:flex-end; gap:8px; flex-wrap:wrap; margin-left:auto; }
      .pn-footer-actions button {
        padding:clamp(5px, 1dvh, 8px) clamp(12px, 2vw, 20px);
        font-size:clamp(12.5px, 1.7vw, 16px); border-radius:9px; font-weight:700; line-height:1.15;
      }
      .pn-footer-actions button.primary { background:linear-gradient(180deg,#e27e5b,#c9623f); border:1.5px solid #f29a7c; color:#fff; box-shadow:0 3px 10px rgba(120,50,20,0.35); }
      .pn-footer-actions button.gold-btn, .pn-footer-actions button.gold { background:linear-gradient(180deg,#e6b44c,#b8831f); border:1.5px solid #ffe08a; color:#1f1304; box-shadow:0 3px 12px rgba(140,95,15,0.4); }

      @media (max-width:460px) {
        .pn-btn-lbl { display:none; }
        .pn-mini-btn { padding:5px 8px; }
      }
    `;
    document.head.appendChild(st);
  }

  function buildGeometryAndTexture() {
    if (tornBorderSvgStr) return;

    const svgDefs = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgDefs.setAttribute('class', 'pn-svg-defs');
    svgDefs.innerHTML = `<defs><clipPath id="pn-torn-clip" clipPathUnits="objectBoundingBox"><path id="pn-torn-clip-path" d="" /></clipPath></defs>`;
    document.body.appendChild(svgDefs);

    const pts = [];
    const pushEdge = (x1, y1, x2, y2, steps, ampU, ampV, seedOffset) => {
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const r1 = seededRand(seedOffset + i * 3.1);
        const r2 = seededRand(seedOffset + i * 7.7 + 19);
        const notch = (r2 > 0.86) ? (r1 * 0.011) : (r1 * 0.0045);
        const wave = Math.sin(t * Math.PI * 5 + seedOffset) * 0.0022;
        pts.push([
          Math.max(0, Math.min(1, x1 + (x2 - x1) * t + ampU * (notch + wave))),
          Math.max(0, Math.min(1, y1 + (y2 - y1) * t + ampV * (notch + wave)))
        ]);
      }
    };
    pushEdge(0.014, 0.018, 0.986, 0.014, 72, 0, 1, 11);
    pushEdge(0.988, 0.022, 0.990, 0.982, 48, -1, 0, 203);
    pushEdge(0.984, 0.986, 0.016, 0.988, 72, 0, -1, 417);
    pushEdge(0.010, 0.978, 0.012, 0.024, 48, 1, 0, 619);

    const dNorm = pts.map(([u, v], i) => `${i === 0 ? 'M' : 'L'}${u.toFixed(4)} ${v.toFixed(4)}`).join(' ') + ' Z';
    document.getElementById('pn-torn-clip-path').setAttribute('d', dNorm);

    const dSvg = pts.map(([u, v], i) => `${i === 0 ? 'M' : 'L'}${(u * 1000).toFixed(1)} ${(v * 640).toFixed(1)}`).join(' ') + ' Z';
    tornBorderSvgStr = `
      <svg class="pn-torn-edge-svg" viewBox="0 0 1000 640" preserveAspectRatio="none">
        <path d="${dSvg}" fill="none" stroke="rgba(78,44,14,0.58)" stroke-width="5" stroke-linejoin="round" />
        <path d="${dSvg}" fill="none" stroke="rgba(255,240,205,0.35)" stroke-width="1.6" stroke-dasharray="6 4" />
      </svg>`;

    const c = document.createElement('canvas');
    c.width = 460; c.height = 460;
    const g = c.getContext('2d');
    const img = g.createImageData(460, 460);
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (Math.random() - 0.5) * 26;
      img.data[i] = 224 + n;
      img.data[i + 1] = 200 + n * 0.9;
      img.data[i + 2] = 156 + n * 0.75;
      img.data[i + 3] = 52;
    }
    g.putImageData(img, 0, 0);
    for (let i = 0; i < 28; i++) {
      const x1 = Math.random() * 460, y1 = Math.random() * 460, ang = Math.random() * Math.PI * 2, len = 60 + Math.random() * 170;
      const x2 = x1 + Math.cos(ang) * len, y2 = y1 + Math.sin(ang) * len;
      const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * 24, my = (y1 + y2) / 2 + (Math.random() - 0.5) * 24;
      g.strokeStyle = 'rgba(92,54,18,0.08)'; g.lineWidth = 2.4;
      g.beginPath(); g.moveTo(x1, y1); g.quadraticCurveTo(mx, my, x2, y2); g.stroke();
      g.strokeStyle = 'rgba(255,248,224,0.14)'; g.lineWidth = 1.4;
      g.beginPath(); g.moveTo(x1 + 1.5, y1 + 1.5); g.quadraticCurveTo(mx + 1.5, my + 1.5, x2 + 1.5, y2 + 1.5); g.stroke();
    }
    for (let i = 0; i < 16; i++) {
      const x = Math.random() * 460, y = Math.random() * 460, r = 8 + Math.random() * 30;
      const rg = g.createRadialGradient(x, y, 1, x, y, r);
      rg.addColorStop(0, 'rgba(128,78,28,0.10)'); rg.addColorStop(1, 'rgba(128,78,28,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    document.documentElement.style.setProperty('--pn-paper-tex', `url('${c.toDataURL('image/png')}')`);
  }

  function ensureDOM() {
    if (backdrop) return;
    injectStyles();
    buildGeometryAndTexture();

    backdrop = document.createElement('div');
    backdrop.className = 'pn-backdrop';
    backdrop.id = 'pn-backdrop';
    backdrop.innerHTML = `
      <div class="pn-stage">
        <div class="pn-table-shadow" id="pn-table-shadow"></div>
        <div class="pn-rig" id="pn-rig">
          <div class="pn-half-left">
            <div class="pn-quad-top">
              <div class="pn-face"><div class="pn-slice pn-slice-tl" id="pn-slice-tl"></div></div>
              <div class="pn-fold-shade" id="pn-shade-tl"></div>
            </div>
            <div class="pn-hinge-bottom" id="pn-hinge-bl">
              <div class="pn-face"><div class="pn-slice pn-slice-bl" id="pn-slice-bl"></div><div class="pn-fold-shade" id="pn-shade-bl"></div></div>
              <div class="pn-face pn-face-back"><div class="pn-slice pn-slice-bl" id="pn-back-bl"></div><div class="pn-fold-shade" id="pn-shade-bl-back"></div></div>
            </div>
          </div>
          <div class="pn-hinge-right" id="pn-hinge-right">
            <div class="pn-quad-top">
              <div class="pn-face"><div class="pn-slice pn-slice-tr" id="pn-slice-tr"></div><div class="pn-fold-shade" id="pn-shade-tr"></div></div>
              <div class="pn-face pn-face-back"><div class="pn-slice pn-slice-tr" id="pn-back-tr"></div><div class="pn-fold-shade" id="pn-shade-tr-back"></div></div>
            </div>
            <div class="pn-hinge-bottom" id="pn-hinge-br">
              <div class="pn-face"><div class="pn-slice pn-slice-br" id="pn-slice-br"></div><div class="pn-fold-shade" id="pn-shade-br"></div></div>
              <div class="pn-face pn-face-back"><div class="pn-slice pn-slice-br" id="pn-back-br"></div><div class="pn-fold-shade" id="pn-shade-br-back"></div></div>
            </div>
          </div>
        </div>
        <div class="pn-live-wrap" id="pn-live"></div>
      </div>
    `;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop && curOpts && typeof curOpts.onBackdropClick === 'function') {
        curOpts.onBackdropClick();
      }
    });
    document.body.appendChild(backdrop);
    applyFontScale();
  }

  function applyFontScale() {
    document.documentElement.style.setProperty('--pn-font-scale', fontScale.toFixed(2));
    if (backdrop) backdrop.style.setProperty('--pn-font-scale', fontScale.toFixed(2));
    const decBtn = document.getElementById('pn-font-dec');
    const incBtn = document.getElementById('pn-font-inc');
    if (decBtn) decBtn.disabled = fontScale <= MIN_FONT_SCALE + 0.01;
    if (incBtn) incBtn.disabled = fontScale >= MAX_FONT_SCALE - 0.01;
  }

  function playPaperRustle(ms) {
    if (curOpts && typeof curOpts.isMuted === 'function' && curOpts.isMuted()) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const dur = Math.min(0.42, ms * 0.0005);
      const len = Math.floor(audioCtx.sampleRate * dur);
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1050, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2200, audioCtx.currentTime + dur * 0.5);
      filter.frequency.exponentialRampToValueAtTime(920, audioCtx.currentTime + dur);
      filter.Q.value = 1.4;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + dur * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);

      src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      src.start();
    } catch {}
  }

  function buildSheetMarkup(interactive) {
    const pages = (curOpts && curOpts.pages) || [];
    const page = pages[curPageIdx] || pages[0] || { title: '📜 Записка', html: '' };
    const total = pages.length || 1;
    const actionsHtml = (curOpts && typeof curOpts.renderActions === 'function')
      ? curOpts.renderActions(page, curPageIdx, total)
      : '';
    const scrollId = interactive ? 'pn-live-scroll' : '';
    const upId = interactive ? 'pn-btn-up' : '';
    const downId = interactive ? 'pn-btn-down' : '';
    const decId = interactive ? 'pn-font-dec' : '';
    const incId = interactive ? 'pn-font-inc' : '';

    return `
      <div class="pn-old-sheet">
        <div class="pn-crease-h"></div>
        <div class="pn-crease-v"></div>
        <div class="pn-crease-wear"></div>
        ${tornBorderSvgStr}
        <div class="pn-content">
          <div class="pn-header">
            <h2 class="pn-title">${page.title}</h2>
            <div class="pn-top-tools">
              <div class="pn-tool-grp">
                <button class="pn-mini-btn" id="${decId}" ${fontScale <= MIN_FONT_SCALE + 0.01 ? 'disabled' : ''} title="Уменьшить шрифт" onclick="PaperNote.changeFontSize(-1)">А−</button>
                <button class="pn-mini-btn" id="${incId}" ${fontScale >= MAX_FONT_SCALE - 0.01 ? 'disabled' : ''} title="Увеличить шрифт" onclick="PaperNote.changeFontSize(1)">А+</button>
              </div>
              <div class="pn-divider"></div>
              <div class="pn-tool-grp">
                <button class="pn-mini-btn" id="${upId}" title="Прокрутить вверх" onclick="PaperNote.scrollBy(-150)">▲<span class="pn-btn-lbl"> Вверх</span></button>
                <button class="pn-mini-btn" id="${downId}" title="Прокрутить вниз" onclick="PaperNote.scrollBy(150)">▼<span class="pn-btn-lbl"> Вниз</span></button>
              </div>
            </div>
          </div>

          <div class="pn-scroll" id="${scrollId}">${page.html}</div>

          <div class="pn-footer">
            <div class="pn-page-nav">
              <button class="pn-mini-btn" ${curPageIdx <= 0 ? 'disabled' : ''} onclick="PaperNote.stepPage(-1)">◀<span class="pn-btn-lbl"> Назад</span></button>
              <span class="pn-counter">${curPageIdx + 1} / ${total}</span>
              <button class="pn-mini-btn" ${curPageIdx >= total - 1 ? 'disabled' : ''} onclick="PaperNote.stepPage(1)"><span class="pn-btn-lbl">Вперёд </span>▶</button>
            </div>
            <div class="pn-footer-actions">${actionsHtml}</div>
          </div>
        </div>
      </div>
    `;
  }

  function updateScrollButtons() {
    const body = document.getElementById('pn-live-scroll');
    const up = document.getElementById('pn-btn-up');
    const down = document.getElementById('pn-btn-down');
    if (!body || !up || !down) return;
    const canScroll = body.scrollHeight > body.clientHeight + 4;
    const atTop = body.scrollTop <= 3;
    const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 4;
    up.disabled = !canScroll || atTop;
    down.disabled = !canScroll || atBottom;
    down.classList.toggle('scroll-cue', canScroll && !atBottom);
  }

  function syncSheets() {
    applyFontScale();
    const staticHtml = buildSheetMarkup(false);
    ['pn-slice-tl', 'pn-slice-tr', 'pn-slice-bl', 'pn-slice-br'].forEach(id => {
      document.getElementById(id).innerHTML = staticHtml;
    });
    const backHtml = `<div class="pn-old-sheet-back">${tornBorderSvgStr}</div>`;
    ['pn-back-tr', 'pn-back-bl', 'pn-back-br'].forEach(id => {
      document.getElementById(id).innerHTML = backHtml;
    });
    const live = document.getElementById('pn-live');
    live.innerHTML = buildSheetMarkup(true);
    const sc = document.getElementById('pn-live-scroll');
    if (sc) {
      sc.scrollTop = 0;
      sc.addEventListener('scroll', updateScrollButtons);
    }
    applyFontScale();
    requestAnimationFrame(updateScrollButtons);
    setTimeout(updateScrollButtons, 140);
  }

  const easeOutCubic = x => 1 - Math.pow(1 - x, 3);
  const easeInOutCubic = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

  function applyFoldProgress(p) {
    const rig = document.getElementById('pn-rig');
    const hRight = document.getElementById('pn-hinge-right');
    const hBL = document.getElementById('pn-hinge-bl');
    const hBR = document.getElementById('pn-hinge-br');
    const shadow = document.getElementById('pn-table-shadow');

    const p1 = easeOutCubic(Math.min(1, p / 0.55));
    const p2 = easeInOutCubic(Math.max(0, Math.min(1, (p - 0.30) / 0.70)));

    const angY = -176 * (1 - p1);
    const angX = 176 * (1 - p2);
    const tx = 25 * (1 - p1);
    const ty = 25 * (1 - p2);
    const sc = 0.88 + 0.12 * p;
    const tilt = -2.2 * (1 - p);

    rig.style.transform = `translate(${tx.toFixed(2)}%, ${ty.toFixed(2)}%) scale(${sc.toFixed(4)}) rotateZ(${tilt.toFixed(2)}deg)`;
    hRight.style.transform = `translateZ(${((1 - p1) * 3).toFixed(2)}px) rotateY(${angY.toFixed(2)}deg)`;
    hBL.style.transform = `rotateX(${angX.toFixed(2)}deg)`;
    hBR.style.transform = `rotateX(${angX.toFixed(2)}deg)`;

    const shadeR = Math.sin(Math.abs(angY) * Math.PI / 180) * 0.28;
    const shadeB = Math.sin(Math.abs(angX) * Math.PI / 180) * 0.30;
    document.getElementById('pn-shade-tr').style.opacity = shadeR.toFixed(3);
    document.getElementById('pn-shade-tr-back').style.opacity = (shadeR * 0.75).toFixed(3);
    document.getElementById('pn-shade-bl').style.opacity = shadeB.toFixed(3);
    document.getElementById('pn-shade-bl-back').style.opacity = (shadeB * 0.75).toFixed(3);
    document.getElementById('pn-shade-br').style.opacity = Math.min(0.42, shadeR + shadeB).toFixed(3);
    document.getElementById('pn-shade-br-back').style.opacity = Math.min(0.35, (shadeR + shadeB) * 0.7).toFixed(3);

    shadow.style.transform = `scale(${(0.55 + 0.45 * p).toFixed(3)})`;
    shadow.style.opacity = (0.7 + 0.3 * p).toFixed(2);
  }

  function runFoldAnim(fromP, toP, durationMs, onDone) {
    cancelAnimationFrame(animRaf);
    const rig = document.getElementById('pn-rig');
    const live = document.getElementById('pn-live');
    live.classList.remove('show');
    rig.style.display = 'block';

    const start = performance.now();
    const tick = (now) => {
      const raw = Math.min(1, (now - start) / durationMs);
      const p = fromP + (toP - fromP) * raw;
      applyFoldProgress(p);
      if (raw < 1) animRaf = requestAnimationFrame(tick);
      else {
        applyFoldProgress(toP);
        if (onDone) onDone();
      }
    };
    animRaf = requestAnimationFrame(tick);
  }

  window.PaperNote = {
    DEFAULT_STORY_NOTES,
    DEFAULT_DRESS_TEXTS,
    textToParagraphsHtml,

    buildLighthousePages(opts = {}) {
      const gd = opts.gameData || window.GAME_DATA || {};
      const sn = gd.storyNotes || {};
      const intro = sn.atticIntro || DEFAULT_STORY_NOTES.atticIntro;
      const ending = sn.atticEnding || DEFAULT_STORY_NOTES.atticEnding;
      const chapters = Array.isArray(opts.chapters) ? opts.chapters : (Array.isArray(gd.chapters) ? gd.chapters : []);
      const levels = Array.isArray(opts.levels) ? opts.levels : (Array.isArray(gd.levels) ? gd.levels : []);
      const solvedSet = opts.solvedSet instanceof Set ? opts.solvedSet : new Set(Array.isArray(opts.solvedSet) ? opts.solvedSet : []);
      const placedMap = opts.placedMap || {};
      const endingReached = !!opts.endingReached;
      const pages = [];

      if (opts.includeAtticIntro !== false) {
        const introText = Array.isArray(intro.lines) ? intro.lines.join('\n') : (intro.text || DEFAULT_STORY_NOTES.atticIntro.text);
        pages.push({
          key: 'attic_intro',
          title: intro.title || DEFAULT_STORY_NOTES.atticIntro.title,
          html: textToParagraphsHtml(introText)
        });
      }

      chapters.forEach((chap, ci) => {
        const chLevels = levels.map((l, i) => ({ l, i })).filter(o => o.l.chapter === ci);
        const anySolved = chLevels.some(o => solvedSet.has(o.i));
        const placed = (placedMap[ci]?.length || 0);
        const isEndChap = opts.isEndingChapter
          ? opts.isEndingChapter(ci, chap)
          : !!(chap.isEnding || (chap.title && chap.title.toLowerCase().includes('конец')));
        const unlocked = opts.isChapterUnlocked ? opts.isChapterUnlocked(ci, chap) : true;
        const allSolved = opts.isChapterSolved
          ? opts.isChapterSolved(ci, chap)
          : (chLevels.length === 0 ? (isEndChap && endingReached) : chLevels.every(o => solvedSet.has(o.i)));

        if (!opts.showAllChapters) {
          if (!unlocked) return;
          if (opts.requireProgressInChapters) {
            if (!anySolved && placed === 0 && !(isEndChap && endingReached)) return;
          } else {
            if (!anySolved && placed === 0 && !isEndChap) return;
          }
        }

        let html = '';
        if (chap.introQuote) html += textToParagraphsHtml(chap.introQuote, 'quote');
        chLevels.forEach(({ l, i }) => {
          const line = l.albumLine || l.story;
          if ((opts.showAllChapters || solvedSet.has(i)) && line) {
            const cleanLine = String(line).trim().replace(/\r?\n+/g, '<br>');
            html += `<p class="paper-line">✦ ${cleanLine}</p>`;
          }
        });
        if ((opts.showAllChapters || allSolved) && chap.epilogue) {
          html += textToParagraphsHtml(chap.epilogue, 'epi');
        }
        if ((opts.showAllChapters || placed >= chap.beadsTotal) && chap.secretText) {
          html += textToParagraphsHtml(chap.secretText, 'secret-line');
        }
        pages.push({ key: `chap_${ci}`, title: `📜 ${chap.albumTitle}`, html });
      });

      if (opts.showAllChapters || endingReached) {
        const endText = Array.isArray(ending.lines) ? ending.lines.join('\n') : (ending.text || DEFAULT_STORY_NOTES.atticEnding.text);
        pages.push({
          key: 'attic_ending',
          title: ending.title || DEFAULT_STORY_NOTES.atticEnding.title,
          html: textToParagraphsHtml(endText)
        });
      }

      return pages;
    },

    buildWorkshopPages(opts = {}) {
      const dd = opts.dressData || window.DRESS_DATA || {};
      const texts = dd.texts || {};
      const t1 = Object.assign({}, DEFAULT_DRESS_TEXTS.dress1, texts.dress1 || {});
      const t2 = Object.assign({}, DEFAULT_DRESS_TEXTS.dress2, texts.dress2 || {});
      const wd = opts.dressSave || {};
      const embTotal = opts.embTotal || dd.embItems?.length || 8;
      const cutCnt = opts.cutCnt !== undefined ? opts.cutCnt : (wd.cutDone ? Object.values(wd.cutDone).filter(Boolean).length : 0);
      const sewCnt = opts.sewCnt !== undefined ? opts.sewCnt : (Array.isArray(wd.seams) ? wd.seams.filter(Boolean).length : 0);
      const embCnt = opts.embCnt !== undefined ? opts.embCnt : (Array.isArray(wd.emb) ? wd.emb.filter(Boolean).length : 0);
      const screen = opts.screen || wd.screen || 'shelf';
      const shelfOutfitIdx = opts.shelfOutfitIdx !== undefined ? opts.shelfOutfitIdx : (wd.shelfOutfitIdx || 0);
      const hl = opts.highlightStage || 0;
      const includeLocked = !!opts.includeLocked;
      const showAll = !!opts.showAll;
      const pages = [];

      let d1Html = textToParagraphsHtml(t1.noteShelf, hl === 0 && includeLocked ? 'new-line' : '');
      if (showAll || cutCnt >= 6) d1Html += textToParagraphsHtml(t1.noteCut, hl === 1 && includeLocked ? 'new-line' : '');
      else if (includeLocked) d1Html += `<p class="paper-line locked">🔒 Продолжение откроется, когда выкроишь все детали (${cutCnt}/6)...</p>`;

      if (showAll || sewCnt >= 5) d1Html += textToParagraphsHtml(t1.noteSew, hl === 2 && includeLocked ? 'new-line' : '');
      else if (includeLocked) d1Html += `<p class="paper-line locked">🔒 Следующая часть откроется после сшивания всех швов (${sewCnt}/5)...</p>`;

      if (showAll || embCnt >= embTotal) {
        const embHtml = textToParagraphsHtml(t1.noteEmb, hl === 3 && includeLocked ? 'new-line' : '');
        d1Html += embHtml.replace(/<p ([^>]*)>(.*?)<\/p>/g, '<p $1><b>$2</b></p>');
      } else if (includeLocked) {
        d1Html += `<p class="paper-line locked">🔒 Финал истории проявится после завершения всей вышивки (${embCnt}/${embTotal})...</p>`;
      }

      pages.push({ key: 'workshop_dress1', title: t1.noteTitle, html: d1Html });

      if (showAll || embCnt >= embTotal || screen === 'decor' || screen === 'blueprint2' || shelfOutfitIdx >= 1) {
        let decHtml = textToParagraphsHtml(t1.decorNote1, includeLocked ? 'new-line' : '') + textToParagraphsHtml(t1.decorNote2);
        if (includeLocked && t1.decorNoteHint) {
          decHtml += `<p class="paper-line" style="font-size:clamp(14px,1.7vw,17px);color:#5c3d1e;"><i>${t1.decorNoteHint}</i></p>`;
        }
        pages.push({ key: 'workshop_decor', title: t1.decorNoteTitle, html: decHtml });
      }

      if (showAll || shelfOutfitIdx >= 1 || screen === 'blueprint2') {
        let d2Html = textToParagraphsHtml(t2.noteIntro, includeLocked ? 'new-line' : '');
        if (includeLocked && t2.blueprintDesc) {
          d2Html += `<p class="paper-line" style="font-size:clamp(14px,1.7vw,17px);color:#5c3d1e;"><i>${t2.blueprintDesc}</i></p>`;
        }
        pages.push({ key: 'workshop_dress2', title: t2.noteTitle, html: d2Html });
      }

      return pages;
    },

    open(opts) {
      ensureDOM();
      cancelAnimationFrame(animRaf);
      isClosing = false;
      isOpenFlag = true;
      openedAt = Date.now();
      curOpts = opts || {};
      curPageIdx = Math.max(0, Math.min((curOpts.pages?.length || 1) - 1, curOpts.pageIdx || 0));

      syncSheets();
      backdrop.classList.add('show');
      playPaperRustle(OPEN_MS);
      runFoldAnim(0, 1, OPEN_MS, () => {
        document.getElementById('pn-rig').style.display = 'none';
        document.getElementById('pn-live').classList.add('show');
        updateScrollButtons();
      });
    },
    close(onDone) {
      if (!backdrop || !isOpenFlag || isClosing) return;
      isClosing = true;
      syncSheets();
      playPaperRustle(CLOSE_MS);
      runFoldAnim(1, 0, CLOSE_MS, () => {
        backdrop.classList.remove('show');
        isOpenFlag = false;
        isClosing = false;
        if (onDone) onDone();
      });
    },
    hideInstant() {
      cancelAnimationFrame(animRaf);
      isClosing = false;
      isOpenFlag = false;
      if (backdrop) backdrop.classList.remove('show');
    },
    isOpen() { return isOpenFlag; },
    getAgeMs() { return Date.now() - openedAt; },
    stepPage(delta) {
      if (!curOpts || !curOpts.pages) return;
      const ni = curPageIdx + delta;
      if (ni < 0 || ni >= curOpts.pages.length) return;
      curPageIdx = ni;
      if (typeof curOpts.onPageChange === 'function') curOpts.onPageChange(curPageIdx, delta);
      syncSheets();
    },
    scrollBy(dy) {
      const sc = document.getElementById('pn-live-scroll');
      if (!sc) return;
      sc.scrollBy({ top: dy, behavior: 'smooth' });
      setTimeout(updateScrollButtons, 260);
    },
    changeFontSize(delta) {
      const next = Math.max(MIN_FONT_SCALE, Math.min(MAX_FONT_SCALE, Math.round((fontScale + delta * FONT_STEP) * 100) / 100));
      if (next === fontScale) return;
      fontScale = next;
      try { localStorage.setItem(FONT_SCALE_KEY, String(fontScale)); } catch {}
      applyFontScale();
      requestAnimationFrame(updateScrollButtons);
      setTimeout(updateScrollButtons, 80);
    }
  };
})();