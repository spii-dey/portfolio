(() => {
  'use strict';

  const PAGES = ['home', 'about', 'games', 'hobbies', 'movies', 'songs', 'socials'];
  const SUITS = [
    { key: 'classic', label: 'CLASSIC', className: '' },
    { key: 'symbiote', label: 'SYMBIOTE', className: 'suit-symbiote' },
    { key: '2099', label: 'SUIT 2099', className: 'suit-2099' }
  ];

  // ---------- Crisp SVG Icon Helpers ----------
  const SVG = {
    spider: (cls = '') => `<svg class="${cls}" viewBox="0 0 100 100" fill="none"><ellipse cx="50" cy="48" rx="11" ry="15" fill="currentColor"/><circle cx="50" cy="28" r="7" fill="currentColor"/><path d="M44 35 L20 18 M42 42 L12 38 M42 50 L14 66 M45 58 L28 84 M56 35 L80 18 M58 42 L88 38 M58 50 L86 66 M55 58 L72 84" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    lock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    menu: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    external: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    gamepad: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
    film: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
    grid: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`
  };

  // ---------- State & Persistence ----------
  const cloneDefault = () => JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));

  function loadState() {
    try {
      const raw = localStorage.getItem(SPIDEY_STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      const merged = { ...cloneDefault(), ...parsed };
      if (!parsed._githubSeeded) {
        const socials = Array.isArray(merged.socials) ? [...merged.socials] : [];
        const hasGithub = socials.some((s) => String(s.url || '').toLowerCase().includes('github.com/spii-dey') || String(s.platform || '').toLowerCase().includes('github'));
        if (!hasGithub) {
          socials.push({ id: 'soc-4', platform: 'GitHub', username: 'spii-dey', url: 'https://github.com/spii-dey', icon: '🐙' });
        }
        merged.socials = socials;
        merged._githubSeeded = true;
      }
      if (!parsed._v16SadAboutSeeded) {
        const defs = cloneDefault();
        merged.hero = { ...(defs.hero), ...(merged.hero || {}), sadQuotes: defs.hero.sadQuotes };
        merged.about = {
          ...(defs.about),
          ...(merged.about || {}),
          quotes: defs.about.quotes,
          currentStatus: (merged.about && merged.about.currentStatus) || 'Dead',
          relationshipStatus: (merged.about && merged.about.relationshipStatus) || 'Single'
        };
        delete merged.about.complexion;
        merged._v16SadAboutSeeded = true;
      }
      if (!parsed._v21GamesAndHeroPics) {
        const defs = cloneDefault();
        merged.favoriteHeroes = defs.favoriteHeroes;
        merged.favoriteVillains = defs.favoriteVillains;
        const existingGames = Array.isArray(merged.games) ? [...merged.games] : [];
        const existingTitles = new Set(existingGames.map((g) => String(g.title || '').trim().toLowerCase()));
        defs.games.forEach((g) => {
          if (!existingTitles.has(String(g.title || '').trim().toLowerCase())) {
            existingGames.push(g);
          }
        });
        merged.games = existingGames;
        merged._v17HeroesVillainsSeeded = true;
        merged._v18HeroCardsSeeded = true;
        merged._v19RealMovieHeroPics = true;
        merged._v20HomelanderBarFix = true;
        merged._v21GamesAndHeroPics = true;
      }
      if (!parsed._v22DeeperSadQuotes) {
        const defs = cloneDefault();
        merged.hero = { ...(defs.hero), ...(merged.hero || {}), sadQuotes: defs.hero.sadQuotes };
        merged.about = { ...(defs.about), ...(merged.about || {}), quotes: defs.about.quotes };
        merged._v22DeeperSadQuotes = true;
      }
      if (!parsed._v24HeightWeight) {
        merged.about = { ...(merged.about || {}), height: '176 cm', weight: '52 kg' };
        merged._v23HeightAndTimezone = true;
        merged._v24HeightWeight = true;
      }
      if (!parsed._v25GameDescriptions) {
        const defs = cloneDefault();
        const descByTitle = new Map(defs.games.map((g) => [String(g.title || '').trim().toLowerCase(), g.description]));
        merged.games = (Array.isArray(merged.games) ? merged.games : defs.games).map((g) => ({
          ...g,
          description: g.description || descByTitle.get(String(g.title || '').trim().toLowerCase()) || 'Completed from start to finish — a memorable playthrough in the vault.'
        }));
        merged._v25GameDescriptions = true;
      }
      if (!parsed._v26Top150Games) {
        const defs = cloneDefault();
        const existingGames = Array.isArray(merged.games) ? [...merged.games] : [];
        const existingTitles = new Set(existingGames.map((g) => String(g.title || '').trim().toLowerCase()));
        defs.games.forEach((g) => {
          if (!existingTitles.has(String(g.title || '').trim().toLowerCase())) {
            existingGames.push(g);
          }
        });
        merged.games = existingGames;
        merged._v26Top150Games = true;
      }
      if (!parsed._githubSeeded || !parsed._v16SadAboutSeeded || !parsed._v21GamesAndHeroPics || !parsed._v22DeeperSadQuotes || !parsed._v24HeightWeight || !parsed._v25GameDescriptions || !parsed._v26Top150Games) {
        localStorage.setItem(SPIDEY_STORAGE_KEY, JSON.stringify(merged));
      }
      return merged;
    } catch {
      return cloneDefault();
    }
  }

  const VIEWS_STORAGE_KEY = 'spidey_site_views_v1';
  const viewsChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('spidey_views_channel') : null;
  let visitRecordedForLoad = false;

  function getSiteViews() {
    try {
      const raw = localStorage.getItem(VIEWS_STORAGE_KEY);
      if (!raw) return { count: 0, lastViewedAt: null };
      const parsed = JSON.parse(raw);
      return {
        count: Math.max(0, Number(parsed.count) || 0),
        lastViewedAt: parsed.lastViewedAt || null
      };
    } catch {
      return { count: 0, lastViewedAt: null };
    }
  }

  function formatViewTime(iso) {
    if (!iso) return 'Waiting for first visit';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Active now';
    return 'Last view: ' + d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function refreshAdminLiveViewUI(flash = false) {
    const countEl = document.getElementById('admin-live-views-count');
    const timeEl = document.getElementById('admin-live-views-time');
    const cardEl = document.getElementById('admin-live-views-card');
    if (!countEl) return;
    const data = getSiteViews();
    countEl.textContent = data.count.toLocaleString();
    if (timeEl) timeEl.textContent = formatViewTime(data.lastViewedAt);
    if (flash && cardEl) {
      cardEl.classList.remove('kpi-flash');
      void cardEl.offsetWidth;
      cardEl.classList.add('kpi-flash');
      setTimeout(() => cardEl.classList.remove('kpi-flash'), 900);
    }
  }

  function recordSiteView() {
    const prev = getSiteViews();
    const next = {
      count: prev.count + 1,
      lastViewedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(VIEWS_STORAGE_KEY, JSON.stringify(next));
      if (viewsChannel) viewsChannel.postMessage(next);
    } catch {
      // Ignore storage quota errors
    }
    refreshAdminLiveViewUI(true);
  }

  let state = loadState();
  let isAdminAuthenticated = sessionStorage.getItem('spidey_admin_auth') === '1';
  let activeAdminTab = 'games';
  let editingItemId = null;
  let adminGameQuery = '';
  let adminGameFilter = 'all';
  let adminMovieQuery = '';
  let adminMovieFilter = 'all';
  let activeSongIndex = 0;
  let suitIndex = Math.max(0, SUITS.findIndex((s) => s.key === (localStorage.getItem('spidey_suit') || 'classic')));
  let colorMode = localStorage.getItem('spidey_color_mode') === 'light' ? 'light' : 'dark';
  let mobileMenuOpen = false;
  const wikiImageCache = {};

  const uiState = {
    gameFilter: 'all',
    gameSearch: '',
    gameSort: 'default',
    movieFilter: 'all',
    movieSearch: '',
    movieSort: 'default',
    spotlightIdx: 0,
    quoteIdx: 0,
    heroQuoteIdx: 0
  };
  let heroQuoteTimer = null;
  let aboutQuoteTimer = null;
  let aboutClockTimer = null;
  let gamesSpotlightTimer = null;

  function clearPageTimers() {
    if (heroQuoteTimer) { clearInterval(heroQuoteTimer); heroQuoteTimer = null; }
    if (aboutQuoteTimer) { clearInterval(aboutQuoteTimer); aboutQuoteTimer = null; }
    if (aboutClockTimer) { clearInterval(aboutClockTimer); aboutClockTimer = null; }
    if (gamesSpotlightTimer) { clearInterval(gamesSpotlightTimer); gamesSpotlightTimer = null; }
  }

  function saveState() {
    localStorage.setItem(SPIDEY_STORAGE_KEY, JSON.stringify(state));
  }

  // ---------- Utilities ----------
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function hashString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeComicPoster(title, subtitle = 'SPIDEY VAULT') {
    const seed = hashString(title);
    const palettes = [
      ['#e23636', '#1d4ed8', '#090a0f'],
      ['#1d4ed8', '#e23636', '#0d111c'],
      ['#dc2626', '#2563eb', '#121520'],
      ['#b91c1c', '#1e40af', '#090a0f']
    ];
    const [c1, c2, bg] = palettes[seed % palettes.length];
    const words = String(title).split(/\s+/);
    const lines = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length > 14) {
        if (current) lines.push(current.trim());
        current = w;
      } else {
        current = (current + ' ' + w).trim();
      }
    }
    if (current) lines.push(current.trim());
    const displayLines = lines.slice(0, 4);
    const startY = 175 - (displayLines.length - 1) * 16;

    const textSvg = displayLines
      .map((line, i) => `<text x="150" y="${startY + i * 32}" text-anchor="middle" fill="#f8fafc" font-family="Orbitron, Rajdhani, Arial, sans-serif" font-weight="800" font-size="22">${escapeHtml(line)}</text>`)
      .join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.45"/>
          <stop offset="50%" stop-color="${bg}"/>
          <stop offset="100%" stop-color="${c2}" stop-opacity="0.5"/>
        </linearGradient>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.2" fill="#f8fafc" fill-opacity="0.14"/>
        </pattern>
      </defs>
      <rect width="300" height="400" fill="${bg}"/>
      <rect width="300" height="400" fill="url(#g)"/>
      <rect width="300" height="400" fill="url(#dots)"/>
      <g stroke="#f8fafc" stroke-opacity="0.12" stroke-width="1" fill="none">
        <path d="M150 0v400M0 200h300M0 0l300 400M300 0L0 400"/>
        <circle cx="150" cy="200" r="55"/><circle cx="150" cy="200" r="110"/>
      </g>
      <rect x="14" y="14" width="272" height="372" rx="12" fill="none" stroke="${c1}" stroke-width="2" stroke-opacity="0.7"/>
      <text x="150" y="54" text-anchor="middle" fill="#93c5fd" font-family="Rajdhani, Arial, sans-serif" font-weight="700" font-size="13" letter-spacing="3">${escapeHtml(subtitle)}</text>
      ${textSvg}
      <text x="150" y="365" text-anchor="middle" fill="#e23636" font-family="Orbitron, Arial, sans-serif" font-weight="700" font-size="11" letter-spacing="2">EARTH-616 EDITION</text>
    </svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function resolvePoster(customUrl, title, subtitle) {
    return customUrl && customUrl.trim() ? customUrl.trim() : makeComicPoster(title, subtitle);
  }

  async function fetchWikiThumbnail(wikiTitle, fallbackTitle) {
    const key = wikiTitle || fallbackTitle;
    if (!key) return null;
    if (wikiImageCache[key]) return wikiImageCache[key];

    const trySummary = async (slug) => {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`);
      if (!res.ok) return null;
      const data = await res.json();
      return data?.originalimage?.source || data?.thumbnail?.source || null;
    };

    try {
      let img = wikiTitle ? await trySummary(wikiTitle) : null;
      if (!img && fallbackTitle) {
        const searchRes = await fetch(
          `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(fallbackTitle)}&limit=1&namespace=0&format=json&origin=*`
        );
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          const firstTitle = searchData?.[1]?.[0];
          if (firstTitle) img = await trySummary(firstTitle.replace(/\s+/g, '_'));
        }
      }
      if (img) wikiImageCache[key] = img;
      return img;
    } catch {
      return null;
    }
  }

  async function hydrateMissingPosters(items, urlKey, attrName) {
    const missing = items.filter((item) => !item[urlKey] || !item[urlKey].trim());
    if (!missing.length) return;

    await Promise.allSettled(
      missing.map(async (item) => {
        const imgUrl = await fetchWikiThumbnail(item.wikiTitle, item.title || item.name);
        if (imgUrl) {
          item[urlKey] = imgUrl;
          saveState();
          const imgEl = document.querySelector(`img[${attrName}="${CSS.escape(item.id)}"]`);
          if (imgEl) imgEl.src = imgUrl;
        }
      })
    );
  }

  // ---------- Specular Card Mouse Glow ----------
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  });

  // ---------- Hanging Animated Spiders (Home Top) + Interactive Web Canvas ----------
  function initHangingSpider() {
    if (document.querySelector('.hanging-spider')) return;
    const spiders = [
      { cls: 'hanging-spider hanging-spider--left', color: 'var(--red-bright)' },
      { cls: 'hanging-spider hanging-spider--right', color: 'var(--blue-bright)' }
    ];
    spiders.forEach(({ cls, color }) => {
      const wrap = document.createElement('div');
      wrap.className = cls;
      wrap.setAttribute('aria-hidden', 'true');
      wrap.innerHTML = `
        <div class="spider-silk-thread"></div>
        <div class="spider-crawler" style="color: ${color};">
          ${SVG.spider('')}
        </div>
      `;
      document.body.appendChild(wrap);
    });
  }

  function initWebCanvas() {
    const canvas = document.getElementById('web-canvas');
    const cursorGlow = document.getElementById('cursor-glow');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const mouse = { x: w * 0.65, y: h * 0.45 };

    const isMobileViewport = w <= 768;
    const count = isMobileViewport
      ? Math.max(18, Math.min(24, Math.floor((w * h) / 14000)))
      : Math.max(36, Math.min(64, Math.floor((w * h) / 18000)));
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.58,
      vy: (Math.random() - 0.5) * 0.58,
      isSpider: idx % 7 === 0
    }));

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    window.addEventListener('pointermove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (cursorGlow) {
        cursorGlow.style.opacity = '0.65';
        cursorGlow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
    });
    window.addEventListener('click', (e) => {
      const ripple = document.createElement('div');
      ripple.className = 'click-ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 680);
    });

    function frame() {
      if (document.hidden) {
        requestAnimationFrame(frame);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const isSym = document.body.classList.contains('suit-symbiote');
      const is2099 = document.body.classList.contains('suit-2099');
      const isLight = document.body.classList.contains('theme-light');
      const alpha1 = isLight ? '0.68' : '0.58';
      const alpha2 = isLight ? '0.48' : '0.42';
      const c1 = isSym ? `rgba(168,85,247,${alpha1})` : is2099 ? `rgba(255,30,86,${alpha1})` : `rgba(226,54,54,${alpha1})`;
      const c2 = isSym ? `rgba(56,189,248,${alpha2})` : is2099 ? `rgba(0,180,216,${alpha2})` : `rgba(29,78,216,${alpha2})`;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.fillStyle = n.isSpider ? c1 : c2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.isSpider ? 2.6 : 1.4, 0, Math.PI * 2);
        ctx.fill();

        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 210) {
          ctx.strokeStyle = c1;
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 165) {
            ctx.strokeStyle = c2;
            ctx.lineWidth = 0.78;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ---------- SHA-256 Auth Helper ----------
  async function sha256Hex(message) {
    if (window.crypto && window.crypto.subtle) {
      const msgBuffer = new TextEncoder().encode(message);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    throw new Error('Web Crypto API is unavailable in this browser context.');
  }

  // ---------- 5-Second Spider-Effect Preloader ----------
  function runPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    preloader.innerHTML = `
      <div class="preloader-web-bg"></div>
      <div class="preloader-drop-spider">
        <div class="preloader-drop-thread"></div>
        <div style="width:28px;height:28px;color:var(--red-bright);filter:drop-shadow(0 0 12px var(--red-glow));">
          ${SVG.spider('')}
        </div>
      </div>
      <div class="preloader-wrap">
        <div class="preloader-ring-outer"></div>
        <div class="preloader-ring-inner"></div>
        <div class="preloader-emblem" style="color:var(--red-bright);">
          ${SVG.spider('')}
        </div>
      </div>
      <div class="preloader-status" id="preloader-status">INITIALIZING EARTH-616 NEURAL LINK...</div>
      <div class="preloader-percent" id="preloader-percent">0%</div>
      <div class="preloader-bar"><div class="preloader-bar-fill" id="preloader-fill"></div></div>
    `;

    const pctEl = document.getElementById('preloader-percent');
    const fillEl = document.getElementById('preloader-fill');
    const statusEl = document.getElementById('preloader-status');
    const DURATION_MS = isAdminRoute() ? 250 : 5000;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / DURATION_MS);
      const pct = Math.floor(ratio * 100);

      if (pctEl) pctEl.textContent = `${pct}%`;
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (statusEl) {
        if (pct < 28) statusEl.textContent = 'INITIALIZING EARTH-616 NEURAL LINK...';
        else if (pct < 58) statusEl.textContent = 'SPINNING WEB MATRIX & SHADERS...';
        else if (pct < 86) statusEl.textContent = `SYNCING ${state.games.length} COMPLETED WORLDS...`;
        else statusEl.textContent = 'SUIT CALIBRATION COMPLETE // WELCOME SPIDEY';
      }

      if (ratio < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => preloader.classList.add('fade-out'), 180);
      }
    }
    requestAnimationFrame(tick);
  }

  // ---------- Suit & Color Mode Switchers ----------
  function applySuitTheme() {
    document.body.classList.remove('suit-symbiote', 'suit-2099');
    const current = SUITS[suitIndex] || SUITS[0];
    if (current.className) document.body.classList.add(current.className);
    localStorage.setItem('spidey_suit', current.key);
    const labelEl = document.getElementById('suit-pill-label');
    if (labelEl) labelEl.textContent = current.label;
    const mobSuitLabel = document.getElementById('mobile-suit-label');
    if (mobSuitLabel) mobSuitLabel.textContent = `Suit: ${current.label}`;
  }

  function applyColorMode() {
    const isLight = colorMode === 'light';
    document.documentElement.classList.toggle('theme-light', isLight);
    document.body.classList.toggle('theme-light', isLight);
    localStorage.setItem('spidey_color_mode', colorMode);

    const navBtn = document.getElementById('theme-toggle-btn');
    if (navBtn) {
      navBtn.innerHTML = isLight ? SVG.moon : SVG.sun;
      navBtn.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      navBtn.setAttribute('aria-label', navBtn.title);
    }

    const mobBtn = document.getElementById('mobile-theme-btn');
    if (mobBtn) {
      mobBtn.innerHTML = isLight
        ? `${SVG.moon}<span>Dark Mode</span>`
        : `${SVG.sun}<span>Light Mode</span>`;
    }
  }

  function toggleColorMode() {
    colorMode = colorMode === 'light' ? 'dark' : 'light';
    applyColorMode();
    showToast(colorMode === 'light' ? 'Switched to Light Mode' : 'Switched to Dark Mode');
  }

  function toggleSuitTheme() {
    suitIndex = (suitIndex + 1) % SUITS.length;
    applySuitTheme();
    showToast(`Suit switched to ${SUITS[suitIndex].label}`);
  }

  // ---------- Strict Single-Page & Admin Routing ----------
  function isAdminRoute() {
    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
    const hash = window.location.hash.toLowerCase().replace(/\/+$/, '');
    return (
      path.endsWith('/admin/spidey') ||
      path.endsWith('/admin/spidey.com') ||
      hash === '#/admin/spidey' ||
      hash === '#/admin/spidey.com' ||
      hash === '#admin'
    );
  }

  function getActivePage() {
    const cleanHash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    return PAGES.includes(cleanHash) ? cleanHash : 'home';
  }

  function navigateToPage(page) {
    const target = PAGES.includes(page) ? page : 'home';
    try {
      if (window.location.protocol !== 'file:' && isAdminRoute()) {
        history.pushState({ page: target }, '', `/#${target}`);
      } else {
        window.location.hash = `#${target}`;
      }
    } catch {
      window.location.hash = `#${target}`;
    }
    syncRouteView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function navigateToAdmin() {
    try {
      if (window.location.protocol !== 'file:') {
        history.pushState({ admin: true }, '', '/admin/spidey');
      } else {
        window.location.hash = '#/admin/spidey';
      }
    } catch {
      window.location.hash = '#/admin/spidey';
    }
    syncRouteView();
  }

  function updateNavbarActiveState(activePage) {
    document.querySelectorAll('#nav-links a[data-page], #mobile-float-wrap [data-page]').forEach((el) => {
      el.classList.toggle('active', !isAdminRoute() && el.dataset.page === activePage);
    });
  }

  function syncRouteView() {
    clearPageTimers();
    setMobileSheetOpen(false);
    document.getElementById('nav-links')?.classList.remove('open');
    const portfolioView = document.getElementById('portfolio-view');
    const adminView = document.getElementById('admin-view');

    if (isAdminRoute()) {
      document.body.classList.remove('on-home');
      portfolioView.classList.add('hidden');
      adminView.classList.remove('hidden');
      updateNavbarActiveState('');
      renderAdminView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    adminView.classList.add('hidden');
    portfolioView.classList.remove('hidden');

    if (!visitRecordedForLoad) {
      visitRecordedForLoad = true;
      recordSiteView();
    }

    const activePage = getActivePage();
    document.body.classList.toggle('on-home', activePage === 'home');
    PAGES.forEach((p) => {
      const sec = document.getElementById(p);
      if (!sec) return;
      const isCurrent = p === activePage;
      sec.classList.toggle('page-active', isCurrent);
      sec.hidden = !isCurrent;
      if (!isCurrent) sec.innerHTML = '';
    });

    updateNavbarActiveState(activePage);
    renderPage(activePage);
  }

  function renderPage(page) {
    switch (page) {
      case 'home': return renderHero();
      case 'about': return renderAbout();
      case 'games': return renderGames();
      case 'hobbies': return renderHobbies();
      case 'movies': return renderMovies();
      case 'songs': return renderSongs();
      case 'socials': return renderSocials();
      default: return renderHero();
    }
  }

  // ---------- Render Floating Navbar & Mobile-Only Floating Menu ----------
  function setMobileSheetOpen(open) {
    mobileMenuOpen = Boolean(open);
    const sheet = document.getElementById('mobile-float-sheet');
    const backdrop = document.getElementById('mobile-float-backdrop');
    const moreBtn = document.getElementById('mobile-more-btn');
    if (sheet) sheet.classList.toggle('open', mobileMenuOpen);
    if (backdrop) backdrop.classList.toggle('open', mobileMenuOpen);
    if (moreBtn) moreBtn.classList.toggle('active', mobileMenuOpen);
  }

  function renderMobileFloatMenu() {
    let backdrop = document.getElementById('mobile-float-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'mobile-float-backdrop';
      backdrop.className = 'mobile-float-backdrop';
      document.body.appendChild(backdrop);
    }

    let wrap = document.getElementById('mobile-float-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'mobile-float-wrap';
      wrap.className = 'mobile-float-wrap';
      document.body.appendChild(wrap);
    }

    const active = getActivePage();
    const isLight = colorMode === 'light';
    const currentSuit = SUITS[suitIndex] || SUITS[0];

    wrap.innerHTML = `
      <div class="mobile-float-sheet" id="mobile-float-sheet" role="dialog" aria-label="Mobile Navigation Menu">
        <div class="mobile-sheet-header">
          <span>// SPIDEY NAVIGATION</span>
          <span>EARTH-616</span>
        </div>
        <div class="mobile-sheet-grid">
          <a href="#home" class="mobile-sheet-link ${active === 'home' ? 'active' : ''}" data-page="home">Home</a>
          <a href="#about" class="mobile-sheet-link ${active === 'about' ? 'active' : ''}" data-page="about">About</a>
          <a href="#games" class="mobile-sheet-link ${active === 'games' ? 'active' : ''}" data-page="games">Games</a>
          <a href="#hobbies" class="mobile-sheet-link ${active === 'hobbies' ? 'active' : ''}" data-page="hobbies">Hobbies</a>
          <a href="#movies" class="mobile-sheet-link ${active === 'movies' ? 'active' : ''}" data-page="movies">Movies &amp; Series</a>
          <a href="#songs" class="mobile-sheet-link ${active === 'songs' ? 'active' : ''}" data-page="songs">Fav Songs</a>
          <a href="#socials" class="mobile-sheet-link ${active === 'socials' ? 'active' : ''}" data-page="socials" style="grid-column: span 2; justify-content: center;">Socials &amp; QR Links</a>
        </div>
        <div class="mobile-sheet-controls">
          <button type="button" class="mobile-sheet-action" id="mobile-theme-btn">
            ${isLight ? `${SVG.moon}<span>Dark Mode</span>` : `${SVG.sun}<span>Light Mode</span>`}
          </button>
          <button type="button" class="mobile-sheet-action" id="mobile-suit-btn">
            <span class="suit-dot"></span>
            <span id="mobile-suit-label">Suit: ${currentSuit.label}</span>
          </button>
        </div>
      </div>

      <nav class="mobile-float-dock" aria-label="Mobile Floating Dock">
        <button type="button" class="mobile-dock-btn ${active === 'home' ? 'active' : ''}" data-page="home">
          <span class="mobile-dock-emoji" aria-hidden="true">🏠</span>
          <span>Home</span>
        </button>
        <button type="button" class="mobile-dock-btn ${active === 'about' ? 'active' : ''}" data-page="about">
          <span class="mobile-dock-emoji" aria-hidden="true">👤</span>
          <span>About</span>
        </button>
        <button type="button" class="mobile-dock-btn ${active === 'games' ? 'active' : ''}" data-page="games">
          <span class="mobile-dock-emoji" aria-hidden="true">🎮</span>
          <span>Games</span>
        </button>
        <button type="button" class="mobile-dock-btn ${active === 'movies' ? 'active' : ''}" data-page="movies">
          <span class="mobile-dock-emoji" aria-hidden="true">🎬</span>
          <span>Movies</span>
        </button>
        <button type="button" class="mobile-dock-btn ${active === 'songs' ? 'active' : ''}" data-page="songs">
          <span class="mobile-dock-emoji" aria-hidden="true">🎵</span>
          <span>Music</span>
        </button>
        <button type="button" class="mobile-dock-btn ${active === 'socials' ? 'active' : ''}" data-page="socials">
          <span class="mobile-dock-emoji" aria-hidden="true">🌐</span>
          <span>Socials</span>
        </button>
      </nav>
    `;

    backdrop.onclick = () => setMobileSheetOpen(false);
    document.getElementById('mobile-more-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      document.getElementById('nav-links')?.classList.remove('open');
      setMobileSheetOpen(!mobileMenuOpen);
    });
    document.getElementById('mobile-theme-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleColorMode();
    });
    document.getElementById('mobile-suit-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSuitTheme();
    });

    wrap.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setMobileSheetOpen(false);
        navigateToPage(btn.dataset.page);
      });
    });
  }

  function renderNavbar() {
    const nav = document.getElementById('navbar');
    nav.innerHTML = `
      <div class="nav-inner">
        <a href="#home" class="nav-brand" data-page="home">
          <span style="width:22px;height:22px;color:var(--red-bright);display:inline-flex;">${SVG.spider('')}</span>
          <span>SPIDEY<span class="accent">.616</span></span>
        </a>
        <nav class="nav-links" id="nav-links">
          <a href="#home" data-page="home">Home</a>
          <a href="#about" data-page="about">About</a>
          <a href="#games" data-page="games">Games</a>
          <a href="#hobbies" data-page="hobbies">Hobbies</a>
          <a href="#movies" data-page="movies">Movies &amp; Series</a>
          <a href="#songs" data-page="songs">Fav Songs</a>
          <a href="#socials" data-page="socials">Socials</a>
        </nav>
        <div class="nav-actions">
          <button type="button" class="icon-btn" id="theme-toggle-btn" title="Toggle Dark / Light Mode" aria-label="Toggle Dark / Light Mode">
            ${colorMode === 'light' ? SVG.moon : SVG.sun}
          </button>
          <button type="button" class="suit-pill" id="suit-toggle-btn" title="Switch Spider Suit Theme">
            <span class="suit-dot"></span>
            <span id="suit-pill-label">${SUITS[suitIndex].label}</span>
          </button>
          <button type="button" class="icon-btn nav-toggle" id="nav-toggle-btn" aria-label="Toggle Menu">${SVG.menu}</button>
        </div>
      </div>
    `;

    applySuitTheme();
    applyColorMode();
    renderMobileFloatMenu();

    document.getElementById('theme-toggle-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleColorMode();
    });

    document.getElementById('suit-toggle-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSuitTheme();
    });

    const linksEl = document.getElementById('nav-links');
    document.getElementById('nav-toggle-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      setMobileSheetOpen(false);
      linksEl.classList.toggle('open');
    });

    if (!window.__spideyNavOutsideBound) {
      window.__spideyNavOutsideBound = true;
      document.addEventListener('click', (e) => {
        const navWrap = document.getElementById('navbar');
        if (navWrap && !navWrap.contains(e.target)) {
          document.getElementById('nav-links')?.classList.remove('open');
        }
      });
    }

    nav.querySelectorAll('a[data-page]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        linksEl.classList.remove('open');
        setMobileSheetOpen(false);
        navigateToPage(a.dataset.page);
      });
    });
  }

  // ---------- Real-Time WebGL 3D Extruded Spider-Man Logo ----------
  function init3DSpideyWebGL(canvas) {
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true });
    if (!gl) return;

    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width && rect.height) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };
    resize();

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec3 aCol;
      uniform mat4 uMVP;
      uniform mat4 uModel;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec3 vCol;
      void main() {
        vec4 wp = uModel * vec4(aPos, 1.0);
        vWorldPos = wp.xyz;
        vNorm = normalize((uModel * vec4(aNorm, 0.0)).xyz);
        vCol = aCol;
        gl_Position = uMVP * vec4(aPos, 1.0);
      }
    `;

    const fsSrc = `
      precision mediump float;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec3 vCol;
      uniform vec3 uPrimary;
      uniform vec3 uSecondary;
      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(vec3(0.0, 0.0, 3.6) - vWorldPos);
        vec3 L1 = normalize(vec3(1.6, 2.1, 2.6));
        vec3 L2 = normalize(vec3(-2.2, -1.2, 1.4));
        vec3 L3 = normalize(vec3(0.0, 1.4, -2.0));

        float diff1 = max(dot(N, L1), 0.0);
        float diff2 = max(dot(N, L2), 0.0);
        float diff3 = max(dot(N, L3), 0.0);

        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
        float spec2 = pow(max(dot(N, H2), 0.0), 28.0);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.8);

        vec3 base = vCol * uPrimary;
        vec3 color = base * 0.28
          + base * diff1 * 0.95
          + uSecondary * diff2 * 0.42
          + uPrimary * diff3 * 0.55
          + vec3(1.0, 0.95, 0.96) * spec1 * 0.95
          + uSecondary * spec2 * 0.48
          + mix(uPrimary, uSecondary, 0.45) * fresnel * 0.72;

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    // Geometry Helpers
    const ensureCCW = (pts) => {
      let area = 0;
      for (let i = 0; i < pts.length; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[(i + 1) % pts.length];
        area += x1 * y2 - x2 * y1;
      }
      return area < 0 ? [...pts].reverse() : [...pts];
    };

    const pointInTri = (p, a, b, c) => {
      const cross = (u, v, w) => (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]);
      return cross(a, b, p) >= -1e-6 && cross(b, c, p) >= -1e-6 && cross(c, a, p) >= -1e-6;
    };

    const triangulate = (rawPts) => {
      const pts = ensureCCW(rawPts);
      const idx = pts.map((_, i) => i);
      const tris = [];
      let guard = 0;
      while (idx.length > 3 && guard++ < 500) {
        let earFound = false;
        for (let i = 0; i < idx.length; i++) {
          const prev = pts[idx[(i - 1 + idx.length) % idx.length]];
          const curr = pts[idx[i]];
          const next = pts[idx[(i + 1) % idx.length]];
          const cross = (curr[0] - prev[0]) * (next[1] - curr[1]) - (curr[1] - prev[1]) * (next[0] - curr[0]);
          if (cross <= 1e-6) continue;
          let contains = false;
          for (let j = 0; j < idx.length; j++) {
            const k = idx[j];
            if (k === idx[(i - 1 + idx.length) % idx.length] || k === idx[i] || k === idx[(i + 1) % idx.length]) continue;
            if (pointInTri(pts[k], prev, curr, next)) { contains = true; break; }
          }
          if (!contains) {
            tris.push([prev, curr, next]);
            idx.splice(i, 1);
            earFound = true;
            break;
          }
        }
        if (!earFound) break;
      }
      if (idx.length === 3) tris.push([pts[idx[0]], pts[idx[1]], pts[idx[2]]]);
      return tris;
    };

    const positions = [];
    const normals = [];
    const colors = [];

    const pushTri = (a, b, c, n, col) => {
      positions.push(...a, ...b, ...c);
      normals.push(...n, ...n, ...n);
      colors.push(...col, ...col, ...col);
    };

    const computeNorm = (a, b, c) => {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      return [nx / len, ny / len, nz / len];
    };

    const extrudePoly = (rawPts, depth, domeBoost, frontCol, sideCol) => {
      const pts = ensureCCW(rawPts);
      const tris = triangulate(pts);
      const zCurve = (p) => depth + domeBoost * Math.max(0, 1 - (p[0] * p[0] + p[1] * p[1]) * 1.15);

      for (const [a, b, c] of tris) {
        const fa = [a[0], a[1], zCurve(a)], fb = [b[0], b[1], zCurve(b)], fc = [c[0], c[1], zCurve(c)];
        pushTri(fa, fb, fc, computeNorm(fa, fb, fc), frontCol);

        const ba = [a[0], a[1], -zCurve(a)], bb = [b[0], b[1], -zCurve(b)], bc = [c[0], c[1], -zCurve(c)];
        pushTri(ba, bc, bb, computeNorm(ba, bc, bb), frontCol);
      }

      for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i], p2 = pts[(i + 1) % pts.length];
        const f1 = [p1[0], p1[1], zCurve(p1)], f2 = [p2[0], p2[1], zCurve(p2)];
        const b1 = [p1[0], p1[1], -zCurve(p1)], b2 = [p2[0], p2[1], -zCurve(p2)];
        const n1 = computeNorm(f1, b1, f2);
        pushTri(f1, b1, f2, n1, sideCol);
        pushTri(f2, b1, b2, n1, sideCol);
      }
    };

    // Iconic Sleek Spider-Man Emblem Geometry (Thin Beveled Proportions, No Overlapping Ring)
    const bodyPoly = [
      [0, 0.30], [-0.065, 0.20], [-0.038, 0.06], [-0.115, -0.10],
      [-0.078, -0.31], [0, -0.50], [0.078, -0.31], [0.115, -0.10],
      [0.038, 0.06], [0.065, 0.20]
    ];
    const rightLegs = [
      [[0.048, 0.20], [0.078, 0.16], [0.31, 0.46], [0.40, 0.92], [0.27, 0.50]],
      [[0.072, 0.13], [0.088, 0.08], [0.54, 0.28], [0.84, 0.76], [0.50, 0.34]],
      [[0.095, -0.02], [0.080, -0.07], [0.50, -0.30], [0.78, -0.78], [0.54, -0.23]],
      [[0.072, -0.13], [0.042, -0.18], [0.25, -0.50], [0.38, -0.94], [0.31, -0.46]]
    ];
    const mirror = (poly) => poly.map(([x, y]) => [-x, y]);

    extrudePoly(bodyPoly, 0.052, 0.042, [1.0, 1.0, 1.0], [0.52, 0.58, 0.72]);
    for (const leg of rightLegs) {
      extrudePoly(leg, 0.038, 0.018, [0.96, 0.96, 1.0], [0.48, 0.54, 0.7]);
      extrudePoly(mirror(leg), 0.038, 0.018, [0.96, 0.96, 1.0], [0.48, 0.54, 0.7]);
    }

    const upload = (attr, data, size) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, attr);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };
    upload('aPos', positions, 3);
    upload('aNorm', normals, 3);
    upload('aCol', colors, 3);

    const uMVP = gl.getUniformLocation(prog, 'uMVP');
    const uModel = gl.getUniformLocation(prog, 'uModel');
    const uPrimary = gl.getUniformLocation(prog, 'uPrimary');
    const uSecondary = gl.getUniformLocation(prog, 'uSecondary');

    const matMul = (a, b) => {
      const out = new Float32Array(16);
      for (let c = 0; c < 4; c++) {
        for (let r = 0; r < 4; r++) {
          out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
        }
      }
      return out;
    };

    const perspective = (fov, asp, n, f) => {
      const t = 1 / Math.tan(fov / 2);
      return new Float32Array([t / asp, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);
    };

    let rotY = -0.35, rotX = 0.14, velY = 0.011, dragging = false, lastX = 0, lastY = 0;
    canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; });
    window.addEventListener('pointerup', () => { dragging = false; });
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.012;
      rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.012));
      velY = dx * 0.002;
    });

    gl.enable(gl.DEPTH_TEST);
    const vertCount = positions.length / 3;

    function draw(t) {
      if (!document.body.contains(canvas)) return;
      resize();
      if (!dragging) {
        rotY += velY + (0.011 - velY) * 0.03;
      }

      const bob = Math.sin(t * 0.002) * 0.04;
      const cy = Math.cos(rotY), sy = Math.sin(rotY);
      const cx = Math.cos(rotX), sx = Math.sin(rotX);

      const mRotY = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
      const mRotX = new Float32Array([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]);
      const mModel = matMul(mRotX, mRotY);
      const mView = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, bob, -3.15, 1]);
      const mProj = perspective(0.68, (canvas.width || 1) / (canvas.height || 1), 0.1, 20);
      const mvp = matMul(mProj, matMul(mView, mModel));

      const isSym = document.body.classList.contains('suit-symbiote');
      const is2099 = document.body.classList.contains('suit-2099');
      const pCol = isSym ? [0.72, 0.35, 1.0] : is2099 ? [1.0, 0.14, 0.36] : [0.92, 0.2, 0.22];
      const sCol = isSym ? [0.22, 0.78, 0.98] : is2099 ? [0.0, 0.86, 1.0] : [0.18, 0.45, 0.98];

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uMVP, false, mvp);
      gl.uniformMatrix4fv(uModel, false, mModel);
      gl.uniform3fv(uPrimary, pCol);
      gl.uniform3fv(uSecondary, sCol);
      gl.drawArrays(gl.TRIANGLES, 0, vertCount);

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // ---------- Render Hero (Big SPIDEY + Rotating Sad Quotes + Small Read More + 3D Spider-Man Logo) ----------
  function renderHero() {
    const h = state.hero;
    const sadQuotes = (Array.isArray(h.sadQuotes) && h.sadQuotes.length >= 2)
      ? h.sadQuotes
      : [
          'Sometimes you have to be steady, and give up the thing you want the most — even your dreams.',
          "Everyone thinks I'm okay behind the mask, because nobody asks how heavy it is to wear."
        ];
    if (uiState.heroQuoteIdx >= sadQuotes.length) uiState.heroQuoteIdx = 0;

    const homeEl = document.getElementById('home');
    homeEl.innerHTML = `
      <div class="hero-left">
        <h1 class="hero-title">${escapeHtml(h.title)}</h1>
        <p class="hero-quote" id="hero-sad-quote" title="Click for next quote">“${escapeHtml(sadQuotes[uiState.heroQuoteIdx])}”</p>
        <div class="hero-cta-row">
          <a href="#about" class="btn btn-primary btn-sm" data-goto="about">
            <span>Read More</span> ${SVG.arrowRight}
          </a>
        </div>
      </div>

      <div class="hero-right">
        <div class="hero-aura"></div>
        <div class="hero-hud-ring"></div>
        <div class="hero-hud-ring-2"></div>
        <div class="hero-spidey-3d-stage">
          <canvas id="spidey-3d-canvas" aria-label="Interactive 3D Spider-Man Logo"></canvas>
        </div>
      </div>
    `;

    const swapHeroQuote = () => {
      const qEl = document.getElementById('hero-sad-quote');
      if (!qEl) return;
      uiState.heroQuoteIdx = (uiState.heroQuoteIdx + 1) % sadQuotes.length;
      qEl.style.opacity = '0';
      qEl.style.transform = 'translateY(6px)';
      setTimeout(() => {
        const cur = document.getElementById('hero-sad-quote');
        if (!cur) return;
        cur.textContent = `“${sadQuotes[uiState.heroQuoteIdx]}”`;
        cur.style.opacity = '1';
        cur.style.transform = 'translateY(0)';
      }, 280);
    };

    const qEl = document.getElementById('hero-sad-quote');
    let heroQuotePaused = false;
    qEl?.addEventListener('mouseenter', () => { heroQuotePaused = true; });
    qEl?.addEventListener('mouseleave', () => { heroQuotePaused = false; });
    qEl?.addEventListener('click', swapHeroQuote);

    if (heroQuoteTimer) clearInterval(heroQuoteTimer);
    heroQuoteTimer = setInterval(() => {
      if (!heroQuotePaused && document.getElementById('hero-sad-quote')) swapHeroQuote();
    }, 9000);

    init3DSpideyWebGL(document.getElementById('spidey-3d-canvas'));

    homeEl.querySelectorAll('[data-goto]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToPage(el.dataset.goto);
      });
    });
  }

  // ---------- Render About Page ----------
  function renderAbout() {
    const a = state.about;
    const hobbies = a.hobbiesList || ['Watching Movies', 'Watching Series', 'Playing Games', 'Hearing Music'];
    const quotesPool = (Array.isArray(a.quotes) && a.quotes.length)
      ? a.quotes
      : [{ text: a.rdrQuote || a.philosophy, source: a.rdrSource || 'Arthur Morgan — Red Dead Redemption 2' }];

    if (a.rdrQuote && quotesPool[0] && quotesPool[0].text !== a.rdrQuote) {
      quotesPool[0] = { text: a.rdrQuote, source: a.rdrSource || quotesPool[0].source };
    }
    if (uiState.quoteIdx >= quotesPool.length) uiState.quoteIdx = 0;
    const activeQ = quotesPool[uiState.quoteIdx];

    document.getElementById('about').innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// Identity Dossier</div>
          <h2 class="section-title">About ${escapeHtml(a.name)}</h2>
        </div>
        <span class="section-count">${escapeHtml(a.status)}</span>
      </div>

      <div class="about-grid">
        <div class="card">
          <div id="about-quote-box" style="padding: 1rem 1.15rem; border-left: 3px solid var(--red-bright); background: rgba(226, 54, 54, 0.1); border-radius: 10px; margin-bottom: 1.25rem; cursor: pointer; transition: opacity 0.3s ease;" title="Click for next quote">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <strong id="about-quote-source" style="font-family: var(--font-mono); font-size:0.74rem; color: #fda4af; letter-spacing: 0.08em;">${escapeHtml(activeQ.source)}</strong>
              <span id="about-quote-counter" style="font-family: var(--font-mono); font-size:0.7rem; color: var(--text-muted);">${String(uiState.quoteIdx + 1).padStart(2, '0')} / ${String(quotesPool.length).padStart(2, '0')}</span>
            </div>
            <p id="about-quote-text" style="font-size: 1.08rem; font-family: var(--font-heading); font-weight: 600; margin-top: 0.28rem; color: #f8fafc;">“${escapeHtml(activeQ.text)}”</p>
          </div>

          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem; margin-bottom:0.65rem;">
            <h3 style="font-family: var(--font-heading); font-size: 1.35rem;">CS Student &amp; Gamer</h3>
            <span class="pill pill-red">Current Status: ${escapeHtml(a.currentStatus || 'Dead')}</span>
          </div>
          <p style="color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.7;">${escapeHtml(a.bio)}</p>

          <div style="margin-top: 1.25rem;">
            <h4 style="font-family: var(--font-heading); font-size: 1.1rem; margin-bottom: 0.55rem;">Hobbies</h4>
            <div class="tags-row" style="margin-top: 0;">
              ${hobbies.map((hb) => `<span class="tag">${escapeHtml(hb)}</span>`).join('')}
            </div>
          </div>
        </div>

        <div class="card">
          <h3 style="font-family: var(--font-heading); font-size: 1.4rem;">Personal Specs</h3>
          <ul class="specs-list">
            <li><span>Gender</span><strong>${escapeHtml(a.gender || 'Male')}</strong></li>
            <li><span>Sexuality</span><strong>${escapeHtml(a.sexuality || 'Straight')}</strong></li>
            <li><span>Status</span><strong>${escapeHtml(a.relationshipStatus || 'Single')}</strong></li>
            <li><span>Age</span><strong>${escapeHtml(a.age)}</strong></li>
            <li><span>Height</span><strong>${escapeHtml(a.height || '176 cm')}</strong></li>
            <li><span>Weight</span><strong>${escapeHtml(a.weight || '52 kg')}</strong></li>
            <li><span>Location</span><strong>${escapeHtml(a.location || 'Tamil Nadu')}</strong></li>
            <li><span>Languages</span><strong>${escapeHtml(a.languages || 'Malayalam, Tamil, English, Hindi')}</strong></li>
          </ul>
          <div style="margin-top: 1.5rem; display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" id="about-to-games">Browse ${state.games.length} Games ${SVG.arrowRight}</button>
            <button class="btn btn-secondary btn-sm" id="about-to-home">← Back Home</button>
          </div>
        </div>
      </div>

      <div class="card tz-card">
        <div class="tz-header">
          <div>
            <div class="section-kicker" style="margin-bottom:0.15rem;">// Timezone Sync</div>
            <h3 style="font-family: var(--font-heading); font-size: 1.3rem;">Timezone Comparator</h3>
          </div>
          <span class="pill pill-red" id="tz-diff-badge">Calculating...</span>
        </div>

        <div class="tz-grid">
          <div class="tz-box tz-box--india">
            <span class="tz-label">🇮🇳 Spidey's Timezone &bull; India (IST)</span>
            <div class="tz-clock" id="tz-india-time">--:--:--</div>
            <div class="tz-date" id="tz-india-date">Asia/Kolkata (UTC+05:30)</div>
          </div>

          <div class="tz-box tz-box--compare">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap;">
              <label for="tz-search-input" class="tz-label">🌍 Compare Timezone</label>
            </div>
            <div class="search-pill-wrap" style="width:100%;">
              ${SVG.search}
              <input type="search" id="tz-search-input" class="input" style="width:100%;min-width:0;" placeholder="Search country, city, or zone..." />
            </div>
            <select id="tz-compare-select" class="select" style="width:100%;margin-bottom:0.2rem;"></select>
            <div class="tz-clock" id="tz-other-time">--:--:--</div>
            <div class="tz-date" id="tz-other-date">Select a city or country</div>
          </div>
        </div>

        <div class="tz-presets" id="tz-presets">
          <button type="button" class="filter-tab" data-tz="Europe/London">🇬🇧 London</button>
          <button type="button" class="filter-tab" data-tz="Asia/Dubai">🇦🇪 UAE (Dubai)</button>
          <button type="button" class="filter-tab" data-tz="America/New_York">🇺🇸 New York</button>
          <button type="button" class="filter-tab" data-tz="Asia/Singapore">🇸🇬 Singapore</button>
          <button type="button" class="filter-tab" data-tz="Asia/Tokyo">🇯🇵 Tokyo</button>
          <button type="button" class="filter-tab" data-tz="__local__">📍 My Local</button>
        </div>
      </div>
    `;

    const swapQuote = () => {
      const box = document.getElementById('about-quote-box');
      if (!box) return;
      uiState.quoteIdx = (uiState.quoteIdx + 1) % quotesPool.length;
      const nextQ = quotesPool[uiState.quoteIdx];
      box.style.opacity = '0.25';
      setTimeout(() => {
        const srcEl = document.getElementById('about-quote-source');
        const txtEl = document.getElementById('about-quote-text');
        const cntEl = document.getElementById('about-quote-counter');
        if (srcEl) srcEl.textContent = nextQ.source;
        if (txtEl) txtEl.textContent = `“${nextQ.text}”`;
        if (cntEl) cntEl.textContent = `${String(uiState.quoteIdx + 1).padStart(2, '0')} / ${String(quotesPool.length).padStart(2, '0')}`;
        box.style.opacity = '1';
      }, 220);
    };

    const quoteBox = document.getElementById('about-quote-box');
    let quotePaused = false;
    quoteBox?.addEventListener('mouseenter', () => { quotePaused = true; });
    quoteBox?.addEventListener('mouseleave', () => { quotePaused = false; });
    quoteBox?.addEventListener('click', swapQuote);

    if (aboutQuoteTimer) clearInterval(aboutQuoteTimer);
    if (quotesPool.length > 1) {
      aboutQuoteTimer = setInterval(() => {
        if (!quotePaused && document.getElementById('about-quote-box')) swapQuote();
      }, 4500);
    }

    document.getElementById('about-to-games').addEventListener('click', () => navigateToPage('games'));
    document.getElementById('about-to-home').addEventListener('click', () => navigateToPage('home'));

    // Live India vs Visitor Timezone Comparator
    const tzSelect = document.getElementById('tz-compare-select');
    const tzSearch = document.getElementById('tz-search-input');
    if (tzSelect) {
      const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/London';
      const tzList = [
        { zone: 'Asia/Dubai', label: 'UAE — Dubai / Abu Dhabi (GST)' },
        { zone: 'Europe/London', label: 'UK — London (GMT/BST)' },
        { zone: 'America/New_York', label: 'USA — New York (EST/EDT)' },
        { zone: 'America/Chicago', label: 'USA — Chicago (CST/CDT)' },
        { zone: 'America/Denver', label: 'USA — Denver (MST/MDT)' },
        { zone: 'America/Los_Angeles', label: 'USA — Los Angeles (PST/PDT)' },
        { zone: 'Asia/Riyadh', label: 'Saudi Arabia — Riyadh (AST)' },
        { zone: 'Asia/Qatar', label: 'Qatar — Doha (AST)' },
        { zone: 'Asia/Kuwait', label: 'Kuwait — Kuwait City (AST)' },
        { zone: 'Asia/Muscat', label: 'Oman — Muscat (GST)' },
        { zone: 'Asia/Bahrain', label: 'Bahrain — Manama (AST)' },
        { zone: 'Asia/Singapore', label: 'Singapore (SGT)' },
        { zone: 'Asia/Kuala_Lumpur', label: 'Malaysia — Kuala Lumpur (MYT)' },
        { zone: 'Asia/Bangkok', label: 'Thailand — Bangkok (ICT)' },
        { zone: 'Asia/Jakarta', label: 'Indonesia — Jakarta (WIB)' },
        { zone: 'Asia/Manila', label: 'Philippines — Manila (PHT)' },
        { zone: 'Asia/Ho_Chi_Minh', label: 'Vietnam — Ho Chi Minh (ICT)' },
        { zone: 'Asia/Shanghai', label: 'China — Beijing / Shanghai (CST)' },
        { zone: 'Asia/Hong_Kong', label: 'Hong Kong (HKT)' },
        { zone: 'Asia/Taipei', label: 'Taiwan — Taipei (CST)' },
        { zone: 'Asia/Seoul', label: 'South Korea — Seoul (KST)' },
        { zone: 'Asia/Tokyo', label: 'Japan — Tokyo (JST)' },
        { zone: 'Australia/Sydney', label: 'Australia — Sydney (AEST/AEDT)' },
        { zone: 'Australia/Perth', label: 'Australia — Perth (AWST)' },
        { zone: 'Pacific/Auckland', label: 'New Zealand — Auckland (NZST/NZDT)' },
        { zone: 'Europe/Berlin', label: 'Germany — Berlin (CET/CEST)' },
        { zone: 'Europe/Paris', label: 'France — Paris (CET/CEST)' },
        { zone: 'Europe/Rome', label: 'Italy — Rome (CET/CEST)' },
        { zone: 'Europe/Madrid', label: 'Spain — Madrid (CET/CEST)' },
        { zone: 'Europe/Amsterdam', label: 'Netherlands — Amsterdam (CET/CEST)' },
        { zone: 'Europe/Zurich', label: 'Switzerland — Zurich (CET/CEST)' },
        { zone: 'Europe/Stockholm', label: 'Sweden — Stockholm (CET/CEST)' },
        { zone: 'Europe/Oslo', label: 'Norway — Oslo (CET/CEST)' },
        { zone: 'Europe/Warsaw', label: 'Poland — Warsaw (CET/CEST)' },
        { zone: 'Europe/Istanbul', label: 'Turkey — Istanbul (TRT)' },
        { zone: 'Europe/Moscow', label: 'Russia — Moscow (MSK)' },
        { zone: 'Europe/Kyiv', label: 'Ukraine — Kyiv (EET/EEST)' },
        { zone: 'America/Toronto', label: 'Canada — Toronto (EST/EDT)' },
        { zone: 'America/Vancouver', label: 'Canada — Vancouver (PST/PDT)' },
        { zone: 'America/Sao_Paulo', label: 'Brazil — Sao Paulo (BRT)' },
        { zone: 'America/Argentina/Buenos_Aires', label: 'Argentina — Buenos Aires (ART)' },
        { zone: 'America/Mexico_City', label: 'Mexico — Mexico City (CST)' },
        { zone: 'Africa/Johannesburg', label: 'South Africa — Johannesburg (SAST)' },
        { zone: 'Africa/Lagos', label: 'Nigeria — Lagos (WAT)' },
        { zone: 'Africa/Cairo', label: 'Egypt — Cairo (EET)' },
        { zone: 'Africa/Nairobi', label: 'Kenya — Nairobi (EAT)' },
        { zone: 'Asia/Karachi', label: 'Pakistan — Karachi (PKT)' },
        { zone: 'Asia/Dhaka', label: 'Bangladesh — Dhaka (BST)' },
        { zone: 'Asia/Colombo', label: 'Sri Lanka — Colombo (IST)' },
        { zone: 'Asia/Kathmandu', label: 'Nepal — Kathmandu (NPT)' },
        { zone: 'Asia/Kolkata', label: 'India — IST (UTC+05:30)' }
      ];

      if (typeof Intl.supportedValuesOf === 'function') {
        const seen = new Set(tzList.map((t) => t.zone));
        try {
          Intl.supportedValuesOf('timeZone').forEach((z) => {
            if (!seen.has(z)) {
              seen.add(z);
              tzList.push({ zone: z, label: z.replace(/_/g, ' ').replace(/\//g, ' — ') });
            }
          });
        } catch {
          // Ignore if browser restricts supportedValuesOf
        }
      }

      if (!tzList.some((t) => t.zone === localZone)) {
        tzList.unshift({ zone: localZone, label: `My Local (${localZone})` });
      }

      let selectedCompare = localZone !== 'Asia/Kolkata' ? localZone : 'Asia/Dubai';
      const populateTzOptions = (query = '') => {
        const q = query.trim().toLowerCase();
        const matches = q
          ? tzList.filter((t) => `${t.label} ${t.zone}`.toLowerCase().includes(q))
          : tzList;
        if (!matches.length) {
          tzSelect.innerHTML = '<option value="">No matching timezone</option>';
          return;
        }
        if (!matches.some((t) => t.zone === selectedCompare)) {
          selectedCompare = matches[0].zone;
        }
        tzSelect.innerHTML = matches
          .map((t) => `<option value="${escapeHtml(t.zone)}" ${t.zone === selectedCompare ? 'selected' : ''}>${escapeHtml(t.label)}</option>`)
          .join('');
      };
      populateTzOptions('');

      const getOffsetMinutes = (date, timeZone) => {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone,
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).formatToParts(date);
        const map = {};
        parts.forEach((p) => { map[p.type] = p.value; });
        const hr = map.hour === '24' ? '00' : map.hour;
        const asUtc = Date.UTC(Number(map.year), Number(map.month) - 1, Number(map.day), Number(hr), Number(map.minute), Number(map.second));
        return Math.round((asUtc - date.getTime()) / 60000);
      };

      const updateTimezones = () => {
        const indiaEl = document.getElementById('tz-india-time');
        const indiaDateEl = document.getElementById('tz-india-date');
        const otherEl = document.getElementById('tz-other-time');
        const otherDateEl = document.getElementById('tz-other-date');
        const diffEl = document.getElementById('tz-diff-badge');
        if (!indiaEl || !otherEl) return;

        const now = new Date();
        const compareZone = tzSelect.value || 'Asia/Dubai';
        const timeOpts = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
        const dateOpts = { weekday: 'short', month: 'short', day: 'numeric' };

        indiaEl.textContent = now.toLocaleTimeString('en-IN', { ...timeOpts, timeZone: 'Asia/Kolkata' });
        if (indiaDateEl) indiaDateEl.textContent = `${now.toLocaleDateString('en-IN', { ...dateOpts, timeZone: 'Asia/Kolkata' })} • IST (UTC+05:30)`;

        try {
          otherEl.textContent = now.toLocaleTimeString('en-US', { ...timeOpts, timeZone: compareZone });
          if (otherDateEl) otherDateEl.textContent = `${now.toLocaleDateString('en-US', { ...dateOpts, timeZone: compareZone })} • ${compareZone}`;

          const diffMins = getOffsetMinutes(now, 'Asia/Kolkata') - getOffsetMinutes(now, compareZone);
          if (diffEl) {
            if (diffMins === 0) {
              diffEl.textContent = 'Same time as India';
            } else {
              const abs = Math.abs(diffMins);
              const hrs = Math.floor(abs / 60);
              const mins = abs % 60;
              const span = `${hrs ? `${hrs}h ` : ''}${mins ? `${mins}m` : ''}`.trim();
              diffEl.textContent = diffMins > 0 ? `India is ${span} ahead` : `India is ${span} behind`;
            }
          }
        } catch {
          otherEl.textContent = '--:--:--';
          if (diffEl) diffEl.textContent = 'Timezone unavailable';
        }
      };

      updateTimezones();
      if (aboutClockTimer) clearInterval(aboutClockTimer);
      aboutClockTimer = setInterval(updateTimezones, 1000);
      tzSelect.addEventListener('change', () => {
        selectedCompare = tzSelect.value;
        updateTimezones();
      });
      tzSearch?.addEventListener('input', (e) => {
        populateTzOptions(e.target.value);
        updateTimezones();
      });
      document.querySelectorAll('#tz-presets [data-tz]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetZone = btn.dataset.tz === '__local__' ? localZone : btn.dataset.tz;
          if (tzSearch) tzSearch.value = '';
          selectedCompare = targetZone;
          populateTzOptions('');
          tzSelect.value = targetZone;
          updateTimezones();
        });
      });
    }
  }

  // ---------- Render Completed Games Vault ----------
  function getFilteredSortedGames() {
    let list = [...state.games];

    if (uiState.gameFilter === 'fav') list = list.filter((g) => g.favorite);
    else if (uiState.gameFilter === 'most') list = list.filter((g) => g.usage === 'most');
    else if (uiState.gameFilter === 'least') list = list.filter((g) => g.usage === 'least');

    if (uiState.gameSearch.trim()) {
      const q = uiState.gameSearch.trim().toLowerCase();
      list = list.filter((g) => g.title.toLowerCase().includes(q));
    }

    const usageRank = { most: 3, normal: 2, least: 1 };
    switch (uiState.gameSort) {
      case 'az': list.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'za': list.sort((a, b) => b.title.localeCompare(a.title)); break;
      case 'most-least': list.sort((a, b) => (usageRank[b.usage] - usageRank[a.usage]) || (b.hours - a.hours)); break;
      case 'least-most': list.sort((a, b) => (usageRank[a.usage] - usageRank[b.usage]) || (a.hours - b.hours)); break;
      case 'fav-first': list.sort((a, b) => Number(b.favorite) - Number(a.favorite) || a.title.localeCompare(b.title)); break;
      default: break;
    }
    return list;
  }

  function openGameModal(gameId) {
    const g = state.games.find((item) => item.id === gameId);
    if (!g) return;
    const modalRoot = document.getElementById('modal-root');
    const poster = resolvePoster(g.posterUrl, g.title, 'COMPLETED GAME');
    const fallback = makeComicPoster(g.title, 'COMPLETED GAME');

    modalRoot.innerHTML = `
      <div class="modal-backdrop" id="game-modal-backdrop">
        <div class="modal-card">
          <img class="modal-poster" src="${poster}" alt="${escapeHtml(g.title)}" onerror="this.onerror=null;this.src='${fallback}'" />
          <div class="modal-body">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem;">
              <span class="pill pill-blue">100% COMPLETED</span>
              <button class="icon-btn" id="close-game-modal" aria-label="Close">✕</button>
            </div>
            <h3 style="font-family:var(--font-display); font-size:1.35rem;">${escapeHtml(g.title)}</h3>
            ${g.usage === 'most' || g.usage === 'least' ? `
              <div class="about-meta-pills" style="margin:0.2rem 0;">
                <span class="pill">${g.usage === 'most' ? '🔥 Most Used' : '💤 Least Used'}</span>
              </div>
            ` : ''}
            <p style="color:var(--text-muted); font-size:0.92rem; line-height:1.58;">
              ${escapeHtml(g.description || 'Completed from start to finish — a memorable playthrough in the vault.')}
            </p>
            ${isAdminAuthenticated ? `
              <div style="display:flex; gap:0.6rem; margin-top:auto;">
                <button class="btn ${g.favorite ? 'btn-primary' : 'btn-secondary'} btn-sm" id="modal-fav-toggle">
                  ${g.favorite ? '★ Favorited' : '☆ Add to Favorites'}
                </button>
              </div>
            ` : (g.favorite ? `
              <div style="margin-top:auto;">
                <span class="pill pill-red">★ Favorite</span>
              </div>
            ` : '')}
          </div>
        </div>
      </div>
    `;

    const close = () => { modalRoot.innerHTML = ''; };
    document.getElementById('close-game-modal').addEventListener('click', close);
    document.getElementById('game-modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'game-modal-backdrop') close();
    });
    document.getElementById('modal-fav-toggle')?.addEventListener('click', () => {
      if (!isAdminAuthenticated) return;
      g.favorite = !g.favorite;
      saveState();
      openGameModal(g.id);
      renderGames();
    });
  }

  function renderGames() {
    const gamesEl = document.getElementById('games');
    const filtered = getFilteredSortedGames();
    const favGames = state.games.filter((g) => g.favorite);
    const mostCount = state.games.filter((g) => g.usage === 'most').length;
    const leastCount = state.games.filter((g) => g.usage === 'least').length;

    const spotPool = favGames.length ? favGames : state.games;
    if (uiState.spotlightIdx >= spotPool.length) uiState.spotlightIdx = 0;
    const spot = spotPool[uiState.spotlightIdx];
    const spotPoster = spot ? resolvePoster(spot.posterUrl, spot.title, 'FEATURED') : '';
    const spotBg = spot ? (spot.fallbackHeaderUrl || spotPoster) : '';

    gamesEl.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// 100% Completed &bull; ${favGames.length} Favorites &bull; ${mostCount} Most Played</div>
          <h2 class="section-title">Completed Games Vault</h2>
        </div>
        <span class="section-count">Showing ${filtered.length} / ${state.games.length}</span>
      </div>

      ${spot ? `
        <div class="vault-spotlight" id="vault-spotlight">
          <img class="vault-spotlight-bg" id="spot-bg-img" src="${escapeHtml(spotBg)}" alt="" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
          <div class="vault-spotlight-content">
            <div id="spot-badges" style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
              <span class="badge badge-fav">★ Featured Favorite</span>
              ${spot.usage === 'most' ? '<span class="badge badge-most">🔥 Most Used</span>' : ''}
            </div>
            <h3 class="vault-spotlight-title" id="spot-title">${escapeHtml(spot.title)}</h3>
            <div class="vault-spotlight-controls">
              <button class="btn btn-primary btn-sm" id="spot-inspect-btn">Inspect Title ${SVG.arrowRight}</button>
              <button class="icon-btn" id="spot-prev-btn" aria-label="Previous Featured">‹</button>
              <button class="icon-btn" id="spot-next-btn" aria-label="Next Featured">›</button>
              <span id="spot-counter" style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);margin-left:0.25rem;">
                ${String(uiState.spotlightIdx + 1).padStart(2, '0')} / ${String(spotPool.length).padStart(2, '0')}
              </span>
            </div>
          </div>
          <div class="vault-spotlight-poster-wrap">
            <img class="vault-spotlight-poster" id="spot-poster-img" src="${escapeHtml(spotPoster)}" alt="${escapeHtml(spot.title)}" referrerpolicy="no-referrer" />
          </div>
        </div>
      ` : ''}

      <div class="controls-bar">
        <div class="filter-tabs" id="game-filter-tabs">
          <button class="filter-tab ${uiState.gameFilter === 'all' ? 'active' : ''}" data-filter="all">All (${state.games.length})</button>
          <button class="filter-tab ${uiState.gameFilter === 'fav' ? 'active' : ''}" data-filter="fav">★ Favorites (${favGames.length})</button>
          <button class="filter-tab ${uiState.gameFilter === 'most' ? 'active' : ''}" data-filter="most">🔥 Most Used (${mostCount})</button>
          <button class="filter-tab ${uiState.gameFilter === 'least' ? 'active' : ''}" data-filter="least">💤 Least Used (${leastCount})</button>
        </div>
        <div class="search-sort-group">
          <div class="search-pill-wrap">
            ${SVG.search}
            <input type="search" id="game-search-input" class="input" placeholder="Search titles..." value="${escapeHtml(uiState.gameSearch)}" />
          </div>
          <select id="game-sort-select" class="select">
            <option value="default" ${uiState.gameSort === 'default' ? 'selected' : ''}>Sort: Default</option>
            <option value="az" ${uiState.gameSort === 'az' ? 'selected' : ''}>A – Z</option>
            <option value="za" ${uiState.gameSort === 'za' ? 'selected' : ''}>Z – A</option>
            <option value="most-least" ${uiState.gameSort === 'most-least' ? 'selected' : ''}>Most Used → Least Used</option>
            <option value="least-most" ${uiState.gameSort === 'least-most' ? 'selected' : ''}>Least Used → Most Used</option>
            <option value="fav-first" ${uiState.gameSort === 'fav-first' ? 'selected' : ''}>Favorites First</option>
          </select>
        </div>
      </div>

      <div class="games-grid" id="games-grid">
        ${filtered.length === 0 ? `<div class="card" style="grid-column: 1 / -1; text-align:center;">No games match your current filter.</div>` : filtered.map((g, idx) => {
          const poster = resolvePoster(g.posterUrl, g.title, 'COMPLETED GAME');
          const headerFallback = g.fallbackHeaderUrl || '';
          const comicFallback = makeComicPoster(g.title, 'COMPLETED GAME');
          const usageBadge = g.usage === 'most'
            ? '<span class="badge badge-most">🔥 Most Used</span>'
            : g.usage === 'least'
              ? '<span class="badge badge-least">💤 Least Used</span>'
              : '';
          return `
            <article class="card game-card reveal-stagger" style="--stagger:${Math.min(idx, 18)}" data-open-game="${escapeHtml(g.id)}">
              <div class="poster-wrap">
                <img
                  data-game-img="${escapeHtml(g.id)}"
                  src="${poster}"
                  alt="${escapeHtml(g.title)} poster"
                  loading="lazy"
                  referrerpolicy="no-referrer"
                  data-fallback-header="${escapeHtml(headerFallback)}"
                  data-fallback-comic="${comicFallback}"
                />
                <span class="poster-expand-dot">${SVG.external}</span>
                <div class="poster-overlay">
                  ${g.favorite || usageBadge ? `
                    <div class="badge-row">
                      ${g.favorite ? '<span class="badge badge-fav">★ Favorite</span>' : ''}
                      ${usageBadge}
                    </div>
                  ` : ''}
                  <h3 class="game-title">${escapeHtml(g.title)}</h3>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    const applySpotlight = (nextIdx) => {
      if (!spotPool.length) return;
      uiState.spotlightIdx = (nextIdx + spotPool.length) % spotPool.length;
      const s = spotPool[uiState.spotlightIdx];
      const p = resolvePoster(s.posterUrl, s.title, 'FEATURED');
      const bg = s.fallbackHeaderUrl || p;
      const titleEl = document.getElementById('spot-title');
      const posterEl = document.getElementById('spot-poster-img');
      const bgEl = document.getElementById('spot-bg-img');
      const cntEl = document.getElementById('spot-counter');
      const badgesEl = document.getElementById('spot-badges');
      if (titleEl) titleEl.textContent = s.title;
      if (posterEl) { posterEl.src = p; posterEl.alt = s.title; }
      if (bgEl) { bgEl.style.display = ''; bgEl.src = bg; }
      if (cntEl) cntEl.textContent = `${String(uiState.spotlightIdx + 1).padStart(2, '0')} / ${String(spotPool.length).padStart(2, '0')}`;
      if (badgesEl) {
        badgesEl.innerHTML = `
          <span class="badge badge-fav">★ Featured Favorite</span>
          ${s.usage === 'most' ? '<span class="badge badge-most">🔥 Most Used</span>' : ''}
        `;
      }
    };

    document.getElementById('spot-inspect-btn')?.addEventListener('click', () => {
      const cur = spotPool[uiState.spotlightIdx];
      if (cur) openGameModal(cur.id);
    });
    document.getElementById('spot-prev-btn')?.addEventListener('click', () => applySpotlight(uiState.spotlightIdx - 1));
    document.getElementById('spot-next-btn')?.addEventListener('click', () => applySpotlight(uiState.spotlightIdx + 1));

    const spotWrap = document.getElementById('vault-spotlight');
    let spotPaused = false;
    spotWrap?.addEventListener('mouseenter', () => { spotPaused = true; });
    spotWrap?.addEventListener('mouseleave', () => { spotPaused = false; });

    if (gamesSpotlightTimer) clearInterval(gamesSpotlightTimer);
    if (spotPool.length > 1) {
      gamesSpotlightTimer = setInterval(() => {
        if (!spotPaused && document.getElementById('vault-spotlight')) {
          applySpotlight(uiState.spotlightIdx + 1);
        }
      }, 4500);
    }

    gamesEl.querySelectorAll('img[data-game-img]').forEach((img) => {
      img.addEventListener('error', function onImgErr() {
        const hdr = this.dataset.fallbackHeader;
        if (hdr && this.src !== hdr) {
          this.dataset.fallbackHeader = '';
          this.src = hdr;
        } else {
          this.removeEventListener('error', onImgErr);
          this.src = this.dataset.fallbackComic;
        }
      });
    });

    hydrateMissingPosters(filtered, 'posterUrl', 'data-game-img');

    gamesEl.querySelectorAll('[data-open-game]').forEach((card) => {
      card.addEventListener('click', () => openGameModal(card.dataset.openGame));
    });

    gamesEl.querySelectorAll('#game-filter-tabs .filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.gameFilter = btn.dataset.filter;
        renderGames();
      });
    });

    const searchInput = document.getElementById('game-search-input');
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      if (val === '/admin/spidey' || val === '/admin/spidey.com') {
        uiState.gameSearch = '';
        navigateToAdmin();
        return;
      }
      uiState.gameSearch = e.target.value;
      const pos = searchInput.selectionStart;
      renderGames();
      const refreshed = document.getElementById('game-search-input');
      refreshed.focus();
      refreshed.setSelectionRange(pos, pos);
    });

    document.getElementById('game-sort-select').addEventListener('change', (e) => {
      uiState.gameSort = e.target.value;
      renderGames();
    });
  }

  // ---------- Render Hobbies ----------
  function renderHobbies() {
    document.getElementById('hobbies').innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// Off-Duty Mode</div>
          <h2 class="section-title">Hobbies &amp; Interests</h2>
        </div>
        <span class="section-count">${state.hobbies.length} Hobbies</span>
      </div>
      <div class="hobbies-grid">
        ${state.hobbies.map((h, i) => `
          <article class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div class="hobby-icon">${escapeHtml(h.icon)}</div>
              <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--red-bright);">0${i + 1}</span>
            </div>
            <h3 style="font-family: var(--font-heading); font-size: 1.25rem; margin-bottom: 0.45rem;">${escapeHtml(h.title)}</h3>
            <p style="color: var(--text-muted); font-size: 0.93rem;">${escapeHtml(h.description)}</p>
            <div class="tags-row">
              ${(h.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ---------- Render Movies & Series ----------
  function renderMovies() {
    const el = document.getElementById('movies');
    const movieCount = state.movies.filter((m) => m.type === 'movie').length;
    const seriesCount = state.movies.filter((m) => m.type === 'series').length;
    const favCount = state.movies.filter((m) => m.favorite).length;

    const heroes = Array.isArray(state.favoriteHeroes) ? state.favoriteHeroes : [];
    const villains = Array.isArray(state.favoriteVillains) ? state.favoriteVillains : [];
    const totalRoster = heroes.length + villains.length;
    const isHeroesView = uiState.movieFilter === 'heroes';
    const searchQ = uiState.movieSearch.trim().toLowerCase();

    const filteredHeroes = heroes.filter((h) => !searchQ || `${h.name} ${h.titleCard || h.alias || ''}`.toLowerCase().includes(searchQ));
    const filteredVillains = villains.filter((v) => !searchQ || `${v.name} ${v.titleCard || v.alias || ''}`.toLowerCase().includes(searchQ));

    let filtered = state.movies.filter((m) => {
      if (uiState.movieFilter === 'fav') return m.favorite;
      if (uiState.movieFilter === 'all') return true;
      return m.type === uiState.movieFilter;
    });

    if (!isHeroesView && searchQ) {
      filtered = filtered.filter((m) => m.title.toLowerCase().includes(searchQ));
    }

    switch (uiState.movieSort) {
      case 'az': filtered.sort((a, b) => a.title.localeCompare(b.title)); break;
      case 'rating': filtered.sort((a, b) => (b.rating - a.rating) || a.title.localeCompare(b.title)); break;
      case 'year': filtered.sort((a, b) => (b.year - a.year) || a.title.localeCompare(b.title)); break;
      case 'fav': filtered.sort((a, b) => Number(b.favorite) - Number(a.favorite) || (b.rating - a.rating)); break;
      default: break;
    }

    const renderCharacterCard = (char, roleType, idx) => {
      const subtitle = char.titleCard || char.alias || (roleType === 'hero' ? 'Favorite Superhero' : 'Anti-Hero / Villain');
      const poster = resolvePoster(char.posterUrl, char.name, subtitle.toUpperCase());
      const fallback = makeComicPoster(char.name, subtitle.toUpperCase());
      const badgeLabel = roleType === 'hero' ? `${char.emblem || '🦸'} Superhero` : `${char.emblem || '💀'} Anti-Hero`;
      const badgeCls = roleType === 'hero' ? 'badge-least' : 'badge-most';
      return `
        <article class="card game-card character-card--${roleType} reveal-stagger" style="--stagger:${Math.min(idx, 12)}">
          <div class="poster-wrap">
            <img data-char-img="${escapeHtml(char.id)}" src="${poster}" alt="${escapeHtml(char.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
            <div class="poster-overlay">
              <div class="badge-row">
                <span class="badge ${badgeCls}">${escapeHtml(badgeLabel)}</span>
              </div>
              <h3 class="game-title">${escapeHtml(char.name)}</h3>
              <div class="character-title-card">${escapeHtml(subtitle)}</div>
            </div>
          </div>
        </article>
      `;
    };

    const visibleCount = isHeroesView ? (filteredHeroes.length + filteredVillains.length) : filtered.length;
    const totalCount = isHeroesView ? totalRoster : state.movies.length;

    el.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// Cinema &amp; Binge &bull; ${movieCount} Movies &bull; ${seriesCount} Series</div>
          <h2 class="section-title">Movies &amp; Series Watched</h2>
        </div>
        <span class="section-count">Showing ${visibleCount} / ${totalCount}</span>
      </div>

      <div class="controls-bar">
        <div class="filter-tabs" id="movie-filter-tabs">
          <button class="filter-tab ${uiState.movieFilter === 'all' ? 'active' : ''}" data-filter="all">All (${state.movies.length})</button>
          <button class="filter-tab ${uiState.movieFilter === 'movie' ? 'active' : ''}" data-filter="movie">Movies (${movieCount})</button>
          <button class="filter-tab ${uiState.movieFilter === 'series' ? 'active' : ''}" data-filter="series">Series (${seriesCount})</button>
          <button class="filter-tab ${uiState.movieFilter === 'fav' ? 'active' : ''}" data-filter="fav">★ Favorites (${favCount})</button>
          <button class="filter-tab ${isHeroesView ? 'active' : ''}" data-filter="heroes">🦸 Heroes &amp; Villains (${totalRoster})</button>
        </div>
        <div class="search-sort-group">
          <div class="search-pill-wrap">
            ${SVG.search}
            <input type="search" id="movie-search-input" class="input" placeholder="${isHeroesView ? 'Search heroes &amp; anti-heroes...' : 'Search movies &amp; series...'}" value="${escapeHtml(uiState.movieSearch)}" />
          </div>
          ${isHeroesView ? '' : `
            <select id="movie-sort-select" class="select">
              <option value="default" ${uiState.movieSort === 'default' ? 'selected' : ''}>Sort: Default</option>
              <option value="fav" ${uiState.movieSort === 'fav' ? 'selected' : ''}>Favorites First</option>
              <option value="rating" ${uiState.movieSort === 'rating' ? 'selected' : ''}>Rating: High → Low</option>
              <option value="year" ${uiState.movieSort === 'year' ? 'selected' : ''}>Year: New → Old</option>
              <option value="az" ${uiState.movieSort === 'az' ? 'selected' : ''}>A – Z</option>
            </select>
          `}
        </div>
      </div>

      ${isHeroesView ? `
        ${filteredHeroes.length === 0 && filteredVillains.length === 0
          ? `<div class="card" style="text-align:center;">No superheroes or anti-heroes match your search.</div>`
          : `
            ${filteredHeroes.length ? `
              <div class="roster-group-header">
                <h3 class="roster-group-title">Favorite Superheroes</h3>
                <span class="section-count">${filteredHeroes.length} Heroes</span>
              </div>
              <div class="movies-grid">
                ${filteredHeroes.map((h, idx) => renderCharacterCard(h, 'hero', idx)).join('')}
              </div>
            ` : ''}

            ${filteredVillains.length ? `
              <div class="roster-group-header roster-group-header--villain">
                <h3 class="roster-group-title">Anti-Heroes &amp; Villains</h3>
                <span class="section-count">${filteredVillains.length} Anti-Heroes</span>
              </div>
              <div class="movies-grid">
                ${filteredVillains.map((v, idx) => renderCharacterCard(v, 'villain', idx)).join('')}
              </div>
            ` : ''}
          `
        }
      ` : `
        <div class="movies-grid">
          ${filtered.length === 0 ? `<div class="card" style="grid-column: 1 / -1; text-align:center;">No movies or series match your search.</div>` : filtered.map((m, idx) => {
            const poster = resolvePoster(m.posterUrl, m.title, m.type === 'series' ? 'WEB SERIES' : 'MOVIE');
            const fallback = makeComicPoster(m.title, m.type === 'series' ? 'WEB SERIES' : 'MOVIE');
            return `
              <article class="card game-card reveal-stagger" style="--stagger:${Math.min(idx, 16)}">
                <div class="poster-wrap">
                  <img data-movie-img="${escapeHtml(m.id)}" src="${poster}" alt="${escapeHtml(m.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
                  ${isAdminAuthenticated
                    ? `<button class="movie-fav-btn ${m.favorite ? 'active' : ''}" style="position:absolute;top:0.7rem;right:0.7rem;z-index:4;" data-movie-fav="${escapeHtml(m.id)}" title="Toggle Favorite">★</button>`
                    : (m.favorite ? `<span class="badge badge-fav" style="position:absolute;top:0.7rem;right:0.7rem;z-index:4;">★ Fav</span>` : '')
                  }
                  <div class="poster-overlay">
                    <div class="badge-row">
                      <span class="badge">${m.type === 'series' ? '📺 Series' : '🎬 Movie'}</span>
                      <span class="badge badge-fav">★ ${escapeHtml(m.rating)}/10</span>
                    </div>
                    <h3 class="game-title">${escapeHtml(m.title)}</h3>
                    <div class="game-meta">
                      <span>${escapeHtml(m.year)}</span>
                    </div>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    if (isHeroesView) {
      hydrateMissingPosters([...filteredHeroes, ...filteredVillains], 'posterUrl', 'data-char-img');
    } else {
      hydrateMissingPosters(filtered, 'posterUrl', 'data-movie-img');
    }

    el.querySelectorAll('#movie-filter-tabs .filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.movieFilter = btn.dataset.filter;
        renderMovies();
      });
    });

    const mSearch = document.getElementById('movie-search-input');
    mSearch?.addEventListener('input', (e) => {
      const val = e.target.value.trim().toLowerCase();
      if (val === '/admin/spidey' || val === '/admin/spidey.com') {
        uiState.movieSearch = '';
        navigateToAdmin();
        return;
      }
      uiState.movieSearch = e.target.value;
      const pos = mSearch.selectionStart;
      renderMovies();
      const ref = document.getElementById('movie-search-input');
      ref?.focus();
      ref?.setSelectionRange(pos, pos);
    });

    document.getElementById('movie-sort-select')?.addEventListener('change', (e) => {
      uiState.movieSort = e.target.value;
      renderMovies();
    });

    el.querySelectorAll('[data-movie-fav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!isAdminAuthenticated) return;
        const target = state.movies.find((m) => m.id === btn.dataset.movieFav);
        if (target) {
          target.favorite = !target.favorite;
          saveState();
          renderMovies();
        }
      });
    });
  }

  // ---------- Render Favorite Songs (Artists + Now Playing Deck + Playlist) ----------
  function renderSongs() {
    const el = document.getElementById('songs');
    if (activeSongIndex >= state.songs.length) activeSongIndex = 0;
    const current = state.songs[activeSongIndex];
    const currentArt = current ? resolvePoster(current.artUrl, current.title, 'TRACK') : '';
    const artists = state.favoriteArtists || ['Imagine Dragons', 'A. R. Rahman', 'Anirudh', 'Sai Abhyankkar', 'Sia', 'Eminem'];

    el.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// Playlist &amp; Favorite Artists</div>
          <h2 class="section-title">Favorite Songs</h2>
        </div>
        <span class="section-count">${state.songs.length} Tracks &bull; ${artists.length} Artists</span>
      </div>

      <div class="card" style="margin-bottom: 1.35rem; padding: 1.05rem 1.25rem;">
        <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--blue-bright);margin-bottom:0.65rem;letter-spacing:0.12em;">// FAVORITE ARTISTS</div>
        <div style="display:flex;flex-wrap:wrap;gap:0.55rem;">
          ${artists.map((artist) => `
            <a href="https://open.spotify.com/search/${encodeURIComponent(artist)}" target="_blank" rel="noopener noreferrer" class="pill pill-red" style="text-decoration:none;cursor:pointer;">
              🎤 ${escapeHtml(artist)}
            </a>
          `).join('')}
        </div>
      </div>

      ${current ? `
        <div class="card now-playing-deck">
          <div class="vinyl-wrap">
            <div class="vinyl-disc"></div>
            <img class="now-playing-art" data-song-img="${escapeHtml(current.id)}" src="${currentArt}" alt="${escapeHtml(current.title)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${makeComicPoster(current.title, 'TRACK')}'" />
          </div>
          <div style="flex:1 1 170px;min-width:0;">
            <div style="display:flex;align-items:center;gap:0.6rem;margin-bottom:0.25rem;">
              <div class="eq-bars"><span></span><span></span><span></span><span></span></div>
              <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--red-bright);">NOW SELECTED // TRACK ${String(activeSongIndex + 1).padStart(2, '0')}</span>
            </div>
            <h3 style="font-family:var(--font-display);font-size:1.3rem;">${escapeHtml(current.title)}</h3>
            <p style="color:var(--text-muted);font-size:0.92rem;">${escapeHtml(current.artist)} &bull; <span style="color:#93c5fd;">${escapeHtml(current.vibe)}</span></p>
          </div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="song-prev">← Prev</button>
            <button class="btn btn-secondary btn-sm" id="song-next">Next →</button>
            ${current.url ? `<a href="${escapeHtml(current.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Listen ${SVG.external}</a>` : ''}
          </div>
        </div>
      ` : ''}

      <div class="songs-grid">
        ${state.songs.map((s, idx) => {
          const art = resolvePoster(s.artUrl, s.title, 'TRACK');
          const fallback = makeComicPoster(s.title, 'TRACK');
          return `
            <article class="card song-card" data-select-song="${idx}" style="${idx === activeSongIndex ? 'border-color:var(--red);' : ''}">
              <span class="song-index">${String(idx + 1).padStart(2, '0')}</span>
              <img class="song-art" data-song-img="${escapeHtml(s.id)}" src="${art}" alt="${escapeHtml(s.title)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
              <div class="song-info">
                <div class="song-title">${escapeHtml(s.title)}</div>
                <div class="song-artist">${escapeHtml(s.artist)}</div>
                <div class="tags-row" style="margin-top: 0.35rem;">
                  <span class="tag">${escapeHtml(s.vibe)}</span>
                </div>
              </div>
              ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" onclick="event.stopPropagation()">Play ${SVG.external}</a>` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;

    hydrateMissingPosters(state.songs, 'artUrl', 'data-song-img');

    document.getElementById('song-prev')?.addEventListener('click', () => {
      activeSongIndex = (activeSongIndex - 1 + state.songs.length) % state.songs.length;
      renderSongs();
    });
    document.getElementById('song-next')?.addEventListener('click', () => {
      activeSongIndex = (activeSongIndex + 1) % state.songs.length;
      renderSongs();
    });
    el.querySelectorAll('[data-select-song]').forEach((card) => {
      card.addEventListener('click', () => {
        activeSongIndex = Number(card.dataset.selectSong);
        renderSongs();
      });
    });
  }

  function getSocialBrand(platform, fallbackIcon) {
    const p = String(platform || '').toLowerCase();
    if (p.includes('instagram')) {
      return {
        cls: 'social-instagram',
        svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`
      };
    }
    if (p.includes('discord')) {
      return {
        cls: 'social-discord',
        svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`
      };
    }
    if (p.includes('snap')) {
      return {
        cls: 'social-snapchat',
        svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.18-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.494-.166-.57-1.918-.222-2.95-.642-3.189-1.226-.031-.063-.052-.15-.055-.225-.015-.243.165-.465.42-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z"/></svg>`
      };
    }
    if (p.includes('github')) {
      return {
        cls: 'social-github',
        svg: `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`
      };
    }
    return { cls: '', svg: `<span style="font-size:1.5rem;">${escapeHtml(fallbackIcon || '🔗')}</span>` };
  }

  // ---------- Render Socials ----------
  function renderSocials() {
    const el = document.getElementById('socials');
    el.innerHTML = `
      <div class="section-header">
        <div>
          <div class="section-kicker">// Connect &amp; Scan</div>
          <h2 class="section-title">Socials &amp; Links</h2>
        </div>
        <span class="section-count">${state.socials.length} Channels</span>
      </div>
      <div class="socials-grid">
        ${state.socials.map((s, idx) => {
          const brand = getSocialBrand(s.platform, s.icon);
          const qrUrl = s.url
            ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=6&bgcolor=ffffff&color=07080d&data=${encodeURIComponent(s.url)}`
            : '';
          return `
            <article class="card social-card ${brand.cls} reveal-stagger" style="--stagger:${idx}">
              <div class="social-icon-orb">${brand.svg}</div>
              <h3 class="social-platform">${escapeHtml(s.platform)}</h3>
              <div class="social-handle">${escapeHtml(s.username)}</div>
              ${qrUrl ? `
                <div class="social-qr-box">
                  <img src="${qrUrl}" alt="${escapeHtml(s.platform)} QR Code" loading="lazy" referrerpolicy="no-referrer" />
                </div>
                <span class="social-qr-hint">Scan QR to Connect</span>
              ` : ''}
              ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-url-link" title="${escapeHtml(s.url)}">${escapeHtml(s.url)}</a>` : ''}
              <div class="social-actions">
                <button class="btn btn-secondary btn-sm" data-copy-user="${escapeHtml(s.username)}">${SVG.copy} Copy</button>
                ${s.url ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open ${SVG.external}</a>` : ''}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    el.querySelectorAll('[data-copy-user]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copyUser;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied "${text}" to clipboard!`);
        } catch {
          showToast(`Handle: ${text}`);
        }
      });
    });
  }

  // ---------- Client-Side Admin Panel (/admin/spidey.com) ----------
  function renderAdminView() {
    const adminView = document.getElementById('admin-view');

    if (!isAdminAuthenticated) {
      adminView.innerHTML = `
        <div class="card admin-login-card">
          <div style="text-align:center; margin-bottom: 1.25rem;">
            <div style="width:48px;height:48px;margin:0 auto;color:var(--red-bright);">${SVG.spider('')}</div>
            <h2 style="font-family: var(--font-display); font-size: 1.5rem; margin-top: 0.5rem;">ADMIN ACCESS</h2>
            <p style="color: var(--text-muted); font-size: 0.86rem;">Route: <code>/admin/spidey</code> &bull; Web Crypto SHA-256</p>
          </div>
          <form id="admin-login-form" class="form-grid">
            <div class="field">
              <label for="admin-user">Username</label>
              <input id="admin-user" class="input" type="text" required autocomplete="username" placeholder="Enter username" />
            </div>
            <div class="field">
              <label for="admin-pass">Password</label>
              <input id="admin-pass" class="input" type="password" required autocomplete="current-password" placeholder="Enter password" />
            </div>
            <button type="submit" class="btn btn-primary">Unlock Vault</button>
            <button type="button" id="admin-back-home" class="btn btn-secondary">← Back to Portfolio</button>
          </form>
        </div>
      `;

      document.getElementById('admin-back-home').addEventListener('click', () => navigateToPage('home'));
      document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const user = document.getElementById('admin-user').value.trim();
        const pass = document.getElementById('admin-pass').value;
        try {
          const hash = await sha256Hex(pass);
          if (user === state.auth.username && hash === state.auth.passwordHash) {
            isAdminAuthenticated = true;
            sessionStorage.setItem('spidey_admin_auth', '1');
            showToast('Welcome back, Spidey!');
            renderAdminView();
          } else {
            showToast('Invalid username or password.');
          }
        } catch (err) {
          showToast(err.message);
        }
      });
      return;
    }

    const favGamesCount = state.games.filter((g) => g.favorite).length;
    const favMoviesCount = state.movies.filter((m) => m.favorite).length;
    const viewsData = getSiteViews();

    adminView.innerHTML = `
      <div class="admin-topbar">
        <div>
          <div class="section-kicker">// /admin/spidey</div>
          <h2 class="section-title">Spidey Command Center</h2>
        </div>
        <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
          <button class="btn btn-secondary btn-sm" id="admin-view-site">← View Site</button>
          <button class="btn btn-danger btn-sm" id="admin-logout-btn">Logout</button>
        </div>
      </div>

      <div class="admin-kpi-strip">
        <div class="admin-kpi-card" id="admin-live-views-card">
          <div class="admin-kpi-lbl">Site Views <span class="live-badge-inline"><span class="live-pulse-dot"></span>LIVE</span></div>
          <div class="admin-kpi-val"><span id="admin-live-views-count">${viewsData.count.toLocaleString()}</span></div>
          <div id="admin-live-views-time" style="font-size:0.68rem;color:var(--text-muted);font-family:var(--font-mono);">${escapeHtml(formatViewTime(viewsData.lastViewedAt))}</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-lbl">Games Vault</div>
          <div class="admin-kpi-val">${state.games.length} <span style="font-size:0.82rem;color:#fde047;font-family:var(--font-mono);">★ ${favGamesCount}</span></div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-lbl">Movies &amp; Series</div>
          <div class="admin-kpi-val">${state.movies.length} <span style="font-size:0.82rem;color:#fde047;font-family:var(--font-mono);">★ ${favMoviesCount}</span></div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-lbl">Tracks &amp; Artists</div>
          <div class="admin-kpi-val">${state.songs.length} <span style="font-size:0.82rem;color:var(--blue-soft);font-family:var(--font-mono);">/ ${(state.favoriteArtists || []).length}</span></div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-lbl">Social Links</div>
          <div class="admin-kpi-val">${state.socials.length} <span style="font-size:0.82rem;color:var(--green);font-family:var(--font-mono);">LIVE</span></div>
        </div>
      </div>

      <div class="admin-tabs" id="admin-tabs">
        ${[
          ['games', `Games (${state.games.length})`],
          ['profile', 'Hero & About'],
          ['hobbies', `Hobbies (${state.hobbies.length})`],
          ['movies', `Movies & Series (${state.movies.length})`],
          ['songs', `Fav Songs (${state.songs.length})`],
          ['socials', `Socials (${state.socials.length})`],
          ['backup', 'Security & Backup']
        ].map(([key, label]) => `
          <button class="filter-tab ${activeAdminTab === key ? 'active' : ''}" data-admin-tab="${key}">${label}</button>
        `).join('')}
      </div>

      <div id="admin-tab-content"></div>
    `;

    document.getElementById('admin-view-site').addEventListener('click', () => navigateToPage('home'));
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      isAdminAuthenticated = false;
      sessionStorage.removeItem('spidey_admin_auth');
      renderAdminView();
      showToast('Logged out of Admin.');
    });

    adminView.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAdminTab = btn.dataset.adminTab;
        editingItemId = null;
        renderAdminView();
      });
    });

    renderAdminTabContent();
  }

  function renderAdminTabContent() {
    const container = document.getElementById('admin-tab-content');
    if (activeAdminTab === 'games') return renderAdminGames(container);
    if (activeAdminTab === 'profile') return renderAdminProfile(container);
    if (activeAdminTab === 'hobbies') return renderAdminHobbies(container);
    if (activeAdminTab === 'movies') return renderAdminMovies(container);
    if (activeAdminTab === 'songs') return renderAdminSongs(container);
    if (activeAdminTab === 'socials') return renderAdminSocials(container);
    if (activeAdminTab === 'backup') return renderAdminBackup(container);
  }

  function renderAdminGames(container) {
    const editing = editingItemId ? state.games.find((g) => g.id === editingItemId) : null;
    const previewUrl = resolvePoster(editing?.posterUrl, editing?.title || 'NEW GAME', 'GAME COVER');

    let list = [...state.games];
    if (adminGameFilter === 'fav') list = list.filter((g) => g.favorite);
    else if (adminGameFilter === 'most') list = list.filter((g) => g.usage === 'most');
    else if (adminGameFilter === 'least') list = list.filter((g) => g.usage === 'least');

    if (adminGameQuery.trim()) {
      const q = adminGameQuery.trim().toLowerCase();
      list = list.filter((g) => g.title.toLowerCase().includes(q));
    }

    container.innerHTML = `
      <div class="card" style="margin-bottom: 1.35rem;">
        <h3 style="font-family: var(--font-heading); font-size:1.3rem; margin-bottom: 0.9rem;">${editing ? 'Edit Completed Game' : 'Add New Completed Game'}</h3>
        <div class="admin-editor-wrap">
          <form id="admin-game-form" class="form-grid">
            <div class="form-row-2">
              <div class="field">
                <label>Game Title</label>
                <input id="g-title" class="input" required value="${escapeHtml(editing?.title || '')}" placeholder="e.g. Marvel's Spider-Man 2" />
              </div>
              <div class="field">
                <label>Usage Tier</label>
                <select id="g-usage" class="select">
                  <option value="most" ${editing?.usage === 'most' ? 'selected' : ''}>🔥 Most Used</option>
                  <option value="normal" ${!editing || editing?.usage === 'normal' ? 'selected' : ''}>✅ Normal</option>
                  <option value="least" ${editing?.usage === 'least' ? 'selected' : ''}>💤 Least Used</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label>Poster URL (optional — auto-fetches if blank)</label>
              <input id="g-poster" class="input" value="${escapeHtml(editing?.posterUrl || '')}" placeholder="https://..." />
            </div>
            <div class="field">
              <label>Description / What You Loved</label>
              <textarea id="g-desc" class="textarea" rows="2" placeholder="e.g. Love the open world, story, and gameplay...">${escapeHtml(editing?.description || '')}</textarea>
            </div>
            <label style="display:flex; align-items:center; gap:0.5rem; cursor:pointer; width:fit-content;">
              <input id="g-fav" type="checkbox" ${editing?.favorite ? 'checked' : ''} />
              <span>Mark as ★ Favorite</span>
            </label>
            <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary btn-sm">${editing ? 'Update Game' : 'Add Game'}</button>
              ${editing ? '<button type="button" id="g-cancel" class="btn btn-secondary btn-sm">Cancel</button>' : ''}
            </div>
          </form>
          <div class="admin-preview-box">
            <img id="g-preview-img" src="${previewUrl}" alt="Game Preview" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${makeComicPoster('PREVIEW', 'GAME COVER')}'" />
          </div>
        </div>
      </div>

      <div class="admin-toolbar">
        <div class="filter-tabs" id="admin-game-filters">
          <button class="filter-tab ${adminGameFilter === 'all' ? 'active' : ''}" data-agf="all">All (${state.games.length})</button>
          <button class="filter-tab ${adminGameFilter === 'fav' ? 'active' : ''}" data-agf="fav">★ Fav (${state.games.filter((g) => g.favorite).length})</button>
          <button class="filter-tab ${adminGameFilter === 'most' ? 'active' : ''}" data-agf="most">🔥 Most (${state.games.filter((g) => g.usage === 'most').length})</button>
          <button class="filter-tab ${adminGameFilter === 'least' ? 'active' : ''}" data-agf="least">💤 Least (${state.games.filter((g) => g.usage === 'least').length})</button>
        </div>
        <div class="search-pill-wrap">
          ${SVG.search}
          <input id="admin-game-search" type="search" class="input" placeholder="Search games..." value="${escapeHtml(adminGameQuery)}" />
        </div>
      </div>

      <div class="admin-list">
        ${list.length === 0 ? `<div class="card" style="text-align:center;">No games found.</div>` : list.map((g) => {
          const thumb = resolvePoster(g.posterUrl, g.title, 'GAME');
          const fallback = makeComicPoster(g.title, 'GAME');
          return `
            <div class="admin-item-row">
              <div class="admin-item-main">
                <img class="admin-thumb" src="${thumb}" alt="${escapeHtml(g.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
                <div class="admin-item-info">
                  <div class="admin-item-title">${escapeHtml(g.title)}</div>
                  <div class="admin-item-meta">
                    <span class="badge ${g.usage === 'most' ? 'badge-most' : g.usage === 'least' ? 'badge-least' : ''}">${g.usage === 'most' ? '🔥 Most Used' : g.usage === 'least' ? '💤 Least Used' : 'Normal'}</span>
                  </div>
                </div>
              </div>
              <div class="admin-item-actions">
                <button class="fav-chip-btn ${g.favorite ? 'active' : ''}" data-toggle-game-fav="${g.id}" title="Toggle Favorite">${g.favorite ? '★ Fav' : '☆ Fav'}</button>
                <button class="btn btn-secondary btn-sm" data-edit-game="${g.id}">Edit</button>
                <button class="btn btn-danger btn-sm" data-del-game="${g.id}">Delete</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('g-poster')?.addEventListener('input', (e) => {
      const prev = document.getElementById('g-preview-img');
      if (prev) prev.src = resolvePoster(e.target.value, document.getElementById('g-title').value || 'PREVIEW', 'GAME COVER');
    });

    container.querySelectorAll('[data-agf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        adminGameFilter = btn.dataset.agf;
        renderAdminTabContent();
      });
    });

    const adminSearch = document.getElementById('admin-game-search');
    adminSearch?.addEventListener('input', (e) => {
      adminGameQuery = e.target.value;
      const pos = adminSearch.selectionStart;
      renderAdminTabContent();
      const ref = document.getElementById('admin-game-search');
      ref?.focus();
      ref?.setSelectionRange(pos, pos);
    });

    document.getElementById('admin-game-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: editing ? editing.id : `game-${Date.now()}`,
        title: document.getElementById('g-title').value.trim(),
        description: document.getElementById('g-desc').value.trim(),
        posterUrl: document.getElementById('g-poster').value.trim(),
        fallbackHeaderUrl: editing?.fallbackHeaderUrl || '',
        wikiTitle: editing?.wikiTitle || '',
        usage: document.getElementById('g-usage').value,
        favorite: document.getElementById('g-fav').checked
      };
      if (editing) {
        state.games = state.games.map((g) => (g.id === editing.id ? payload : g));
        editingItemId = null;
        showToast('Game updated!');
      } else {
        state.games.unshift(payload);
        showToast('Game added to vault!');
      }
      saveState();
      renderAdminView();
    });

    document.getElementById('g-cancel')?.addEventListener('click', () => { editingItemId = null; renderAdminView(); });
    container.querySelectorAll('[data-toggle-game-fav]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = state.games.find((g) => g.id === b.dataset.toggleGameFav);
        if (target) { target.favorite = !target.favorite; saveState(); renderAdminView(); }
      });
    });
    container.querySelectorAll('[data-edit-game]').forEach((b) => {
      b.addEventListener('click', () => { editingItemId = b.dataset.editGame; renderAdminView(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    });
    container.querySelectorAll('[data-del-game]').forEach((b) => {
      b.addEventListener('click', () => {
        state.games = state.games.filter((g) => g.id !== b.dataset.delGame);
        saveState();
        renderAdminView();
        showToast('Game deleted.');
      });
    });
  }

  function renderAdminProfile(container) {
    const aboutQuotesText = (state.about.quotes || [])
      .map((q) => `${q.text} | ${q.source || 'Spidey'}`)
      .join('\n');

    container.innerHTML = `
      <div class="card">
        <h3 style="font-family: var(--font-heading); font-size:1.35rem; margin-bottom: 0.9rem;">Edit Hero &amp; About Dossier</h3>
        <form id="admin-profile-form" class="form-grid">
          <div class="form-row-2">
            <div class="field"><label>Hero Big Title</label><input id="p-title" class="input" value="${escapeHtml(state.hero.title)}" /></div>
            <div class="field"><label>Header Status Badge</label><input id="p-status" class="input" value="${escapeHtml(state.about.status)}" /></div>
            <div class="field"><label>Current Status (About)</label><input id="p-current-status" class="input" value="${escapeHtml(state.about.currentStatus || 'Dead')}" /></div>
            <div class="field"><label>Personal Specs Status</label><input id="p-rel-status" class="input" value="${escapeHtml(state.about.relationshipStatus || 'Single')}" /></div>
          </div>
          <div class="field"><label>Homepage Sad Quotes (one per line)</label><textarea id="p-sad-quotes" class="textarea" rows="5">${escapeHtml((state.hero.sadQuotes || []).join('\n'))}</textarea></div>
          <div class="field"><label>About Rotating Quotes (Quote | Source, one per line)</label><textarea id="p-about-quotes" class="textarea" rows="5">${escapeHtml(aboutQuotesText)}</textarea></div>
          <div class="form-row-2">
            <div class="field"><label>Name</label><input id="p-name" class="input" value="${escapeHtml(state.about.name)}" /></div>
            <div class="field"><label>Gender</label><input id="p-gender" class="input" value="${escapeHtml(state.about.gender || 'Male')}" /></div>
            <div class="field"><label>Age</label><input id="p-age" class="input" type="number" value="${escapeHtml(state.about.age)}" /></div>
            <div class="field"><label>Sexuality</label><input id="p-sexuality" class="input" value="${escapeHtml(state.about.sexuality)}" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>Height</label><input id="p-height" class="input" value="${escapeHtml(state.about.height || '176 cm')}" /></div>
            <div class="field"><label>Weight</label><input id="p-weight" class="input" value="${escapeHtml(state.about.weight || '52 kg')}" /></div>
            <div class="field"><label>Location</label><input id="p-location" class="input" value="${escapeHtml(state.about.location || 'Tamil Nadu')}" /></div>
          </div>
          <div class="field"><label>Languages</label><input id="p-langs" class="input" value="${escapeHtml(state.about.languages || 'Malayalam, Tamil, English, Hindi')}" /></div>
          <div class="field"><label>About Lead Quote (RDR2)</label><input id="p-rdr" class="input" value="${escapeHtml(state.about.rdrQuote || '')}" /></div>
          <div class="field"><label>Bio (CS Student)</label><textarea id="p-bio" class="textarea" rows="3">${escapeHtml(state.about.bio)}</textarea></div>
          <button type="submit" class="btn btn-primary btn-sm" style="width:fit-content;">Save Changes</button>
        </form>
      </div>
    `;

    document.getElementById('admin-profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.hero.title = document.getElementById('p-title').value.trim() || 'SPIDEY';
      state.hero.sadQuotes = document.getElementById('p-sad-quotes').value.split('\n').map((q) => q.trim()).filter(Boolean);
      const parsedAboutQuotes = document.getElementById('p-about-quotes').value
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const parts = line.split('|');
          return {
            text: (parts[0] || '').trim(),
            source: (parts.slice(1).join('|') || 'Spidey // Earth-616').trim()
          };
        })
        .filter((q) => q.text);
      if (parsedAboutQuotes.length) state.about.quotes = parsedAboutQuotes;
      state.about.name = document.getElementById('p-name').value.trim();
      state.about.gender = document.getElementById('p-gender').value.trim();
      state.about.age = Number(document.getElementById('p-age').value) || 21;
      state.about.sexuality = document.getElementById('p-sexuality').value.trim();
      state.about.height = document.getElementById('p-height').value.trim();
      state.about.weight = document.getElementById('p-weight').value.trim();
      state.about.location = document.getElementById('p-location').value.trim();
      state.about.languages = document.getElementById('p-langs').value.trim();
      state.about.status = document.getElementById('p-status').value.trim();
      state.about.currentStatus = document.getElementById('p-current-status').value.trim() || 'Dead';
      state.about.relationshipStatus = document.getElementById('p-rel-status').value.trim() || 'Single';
      state.about.rdrQuote = document.getElementById('p-rdr').value.trim();
      state.about.bio = document.getElementById('p-bio').value.trim();
      saveState();
      showToast('Hero & About updated!');
    });
  }

  function renderAdminHobbies(container) {
    const editing = editingItemId ? state.hobbies.find((h) => h.id === editingItemId) : null;
    container.innerHTML = `
      <div class="card" style="margin-bottom: 1.25rem;">
        <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">${editing ? 'Edit Hobby' : 'Add Hobby'}</h3>
        <form id="admin-hobby-form" class="form-grid">
          <div class="form-row-2">
            <div class="field"><label>Icon (Emoji)</label><input id="h-icon" class="input" value="${escapeHtml(editing?.icon || '🎯')}" /></div>
            <div class="field"><label>Title</label><input id="h-title" class="input" required value="${escapeHtml(editing?.title || '')}" /></div>
          </div>
          <div class="field"><label>Description</label><textarea id="h-desc" class="textarea" rows="2">${escapeHtml(editing?.description || '')}</textarea></div>
          <div class="field"><label>Tags (comma-separated)</label><input id="h-tags" class="input" value="${escapeHtml((editing?.tags || []).join(', '))}" /></div>
          <div style="display:flex; gap:0.6rem;">
            <button type="submit" class="btn btn-primary btn-sm">${editing ? 'Update' : 'Add Hobby'}</button>
            ${editing ? '<button type="button" id="h-cancel" class="btn btn-secondary btn-sm">Cancel</button>' : ''}
          </div>
        </form>
      </div>
      <div class="admin-list">
        ${state.hobbies.map((h) => `
          <div class="admin-item-row">
            <div class="admin-item-main">
              <div style="width:46px;height:46px;border-radius:12px;display:grid;place-items:center;font-size:1.5rem;background:rgba(255,255,255,0.05);border:1px solid var(--border-highlight);">${escapeHtml(h.icon)}</div>
              <div class="admin-item-info">
                <div class="admin-item-title">${escapeHtml(h.title)}</div>
                <div class="admin-item-meta">${(h.tags || []).map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join('')}</div>
              </div>
            </div>
            <div class="admin-item-actions">
              <button class="btn btn-secondary btn-sm" data-edit-hobby="${h.id}">Edit</button>
              <button class="btn btn-danger btn-sm" data-del-hobby="${h.id}">Delete</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById('admin-hobby-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: editing ? editing.id : `hobby-${Date.now()}`,
        icon: document.getElementById('h-icon').value.trim() || '🎯',
        title: document.getElementById('h-title').value.trim(),
        description: document.getElementById('h-desc').value.trim(),
        tags: document.getElementById('h-tags').value.split(',').map((t) => t.trim()).filter(Boolean)
      };
      state.hobbies = editing
        ? state.hobbies.map((h) => (h.id === editing.id ? payload : h))
        : [payload, ...state.hobbies];
      editingItemId = null;
      saveState();
      renderAdminView();
      showToast('Hobby saved!');
    });

    document.getElementById('h-cancel')?.addEventListener('click', () => { editingItemId = null; renderAdminView(); });
    container.querySelectorAll('[data-edit-hobby]').forEach((b) => b.addEventListener('click', () => { editingItemId = b.dataset.editHobby; renderAdminView(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    container.querySelectorAll('[data-del-hobby]').forEach((b) => b.addEventListener('click', () => {
      state.hobbies = state.hobbies.filter((h) => h.id !== b.dataset.delHobby);
      saveState();
      renderAdminView();
    }));
  }

  function renderAdminMovies(container) {
    const editing = editingItemId ? state.movies.find((m) => m.id === editingItemId) : null;
    const previewUrl = resolvePoster(editing?.posterUrl, editing?.title || 'TITLE', 'POSTER');

    let list = state.movies.filter((m) => {
      if (adminMovieFilter === 'fav') return m.favorite;
      if (adminMovieFilter === 'all') return true;
      return m.type === adminMovieFilter;
    });
    if (adminMovieQuery.trim()) {
      const q = adminMovieQuery.trim().toLowerCase();
      list = list.filter((m) => m.title.toLowerCase().includes(q));
    }

    const heroesText = (state.favoriteHeroes || [])
      .map((h) => [h.name, h.titleCard || h.alias, h.posterUrl].filter((x, i) => x || i < 2).join(' | '))
      .join('\n');
    const villainsText = (state.favoriteVillains || [])
      .map((v) => [v.name, v.titleCard || v.alias, v.posterUrl].filter((x, i) => x || i < 2).join(' | '))
      .join('\n');

    container.innerHTML = `
      <div class="card" style="margin-bottom: 1.35rem;">
        <h3 style="font-family: var(--font-heading); font-size:1.3rem; margin-bottom: 0.75rem;">Favorite Superheroes &amp; Anti-Heroes / Villains</h3>
        <form id="admin-roster-form" class="form-grid">
          <div class="form-row-2">
            <div class="field">
              <label>Favorite Superheroes (Name | Title Card | Poster URL, 1 per line)</label>
              <textarea id="fav-heroes-input" class="textarea" rows="6">${escapeHtml(heroesText)}</textarea>
            </div>
            <div class="field">
              <label>Anti-Heroes &amp; Villains (Name | Title Card | Poster URL, 1 per line)</label>
              <textarea id="fav-villains-input" class="textarea" rows="6">${escapeHtml(villainsText)}</textarea>
            </div>
          </div>
          <button type="submit" class="btn btn-primary btn-sm" style="width:fit-content;">Save Heroes &amp; Villains</button>
        </form>
      </div>

      <div class="card" style="margin-bottom: 1.35rem;">
        <h3 style="font-family: var(--font-heading); font-size:1.3rem; margin-bottom: 0.9rem;">${editing ? 'Edit Movie / Series' : 'Add Movie / Series'}</h3>
        <div class="admin-editor-wrap">
          <form id="admin-movie-form" class="form-grid">
            <div class="form-row-2">
              <div class="field"><label>Title</label><input id="m-title" class="input" required value="${escapeHtml(editing?.title || '')}" /></div>
              <div class="field">
                <label>Type</label>
                <select id="m-type" class="select">
                  <option value="movie" ${editing?.type !== 'series' ? 'selected' : ''}>Movie</option>
                  <option value="series" ${editing?.type === 'series' ? 'selected' : ''}>Web Series</option>
                </select>
              </div>
            </div>
            <div class="form-row-2">
              <div class="field"><label>Year</label><input id="m-year" class="input" type="number" value="${editing?.year ?? 2024}" /></div>
              <div class="field"><label>Rating (1-10)</label><input id="m-rating" class="input" type="number" step="0.5" min="1" max="10" value="${editing?.rating ?? 9}" /></div>
            </div>
            <div class="field"><label>Poster URL (optional)</label><input id="m-poster" class="input" value="${escapeHtml(editing?.posterUrl || '')}" /></div>
            <label style="display:flex; align-items:center; gap:0.5rem; width:fit-content;"><input id="m-fav" type="checkbox" ${editing?.favorite ? 'checked' : ''} /><span>★ Favorite</span></label>
            <div style="display:flex; gap:0.6rem;">
              <button type="submit" class="btn btn-primary btn-sm">${editing ? 'Update' : 'Add Title'}</button>
              ${editing ? '<button type="button" id="m-cancel" class="btn btn-secondary btn-sm">Cancel</button>' : ''}
            </div>
          </form>
          <div class="admin-preview-box">
            <img id="m-preview-img" src="${previewUrl}" alt="Poster Preview" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${makeComicPoster('PREVIEW', 'MOVIE')}'" />
          </div>
        </div>
      </div>

      <div class="admin-toolbar">
        <div class="filter-tabs">
          <button class="filter-tab ${adminMovieFilter === 'all' ? 'active' : ''}" data-amf="all">All (${state.movies.length})</button>
          <button class="filter-tab ${adminMovieFilter === 'movie' ? 'active' : ''}" data-amf="movie">Movies (${state.movies.filter((m) => m.type === 'movie').length})</button>
          <button class="filter-tab ${adminMovieFilter === 'series' ? 'active' : ''}" data-amf="series">Series (${state.movies.filter((m) => m.type === 'series').length})</button>
          <button class="filter-tab ${adminMovieFilter === 'fav' ? 'active' : ''}" data-amf="fav">★ Fav (${state.movies.filter((m) => m.favorite).length})</button>
        </div>
        <div class="search-pill-wrap">
          ${SVG.search}
          <input id="admin-movie-search" type="search" class="input" placeholder="Search movies &amp; series..." value="${escapeHtml(adminMovieQuery)}" />
        </div>
      </div>

      <div class="admin-list">
        ${list.map((m) => {
          const thumb = resolvePoster(m.posterUrl, m.title, m.type === 'series' ? 'SERIES' : 'MOVIE');
          const fallback = makeComicPoster(m.title, 'POSTER');
          return `
            <div class="admin-item-row">
              <div class="admin-item-main">
                <img class="admin-thumb" src="${thumb}" alt="${escapeHtml(m.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
                <div class="admin-item-info">
                  <div class="admin-item-title">${escapeHtml(m.title)}</div>
                  <div class="admin-item-meta">
                    <span class="badge">${m.type === 'series' ? '📺 Series' : '🎬 Movie'}</span>
                    <span class="badge">${escapeHtml(m.year)}</span>
                    <span class="badge badge-fav">★ ${escapeHtml(m.rating)}/10</span>
                  </div>
                </div>
              </div>
              <div class="admin-item-actions">
                <button class="fav-chip-btn ${m.favorite ? 'active' : ''}" data-toggle-mov-fav="${m.id}">${m.favorite ? '★ Fav' : '☆ Fav'}</button>
                <button class="btn btn-secondary btn-sm" data-edit-mov="${m.id}">Edit</button>
                <button class="btn btn-danger btn-sm" data-del-mov="${m.id}">Delete</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('admin-roster-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const parseRoster = (raw, prefix, defaultEmblem, existingList) => raw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, idx) => {
          const [name = '', titleCard = '', posterUrl = ''] = line.split('|').map((s) => s.trim());
          const prev = (existingList || []).find((x) => x.name.toLowerCase() === name.toLowerCase());
          return {
            id: prev?.id || `${prefix}-${idx + 1}`,
            name,
            titleCard: titleCard || prev?.titleCard || (prefix === 'hero' ? 'Favorite Superhero' : 'Anti-Hero / Villain'),
            posterUrl: posterUrl || prev?.posterUrl || '',
            wikiTitle: prev?.wikiTitle || name.replace(/\s+/g, '_'),
            emblem: prev?.emblem || defaultEmblem
          };
        })
        .filter((item) => item.name);

      state.favoriteHeroes = parseRoster(document.getElementById('fav-heroes-input').value, 'hero', '🦸', state.favoriteHeroes);
      state.favoriteVillains = parseRoster(document.getElementById('fav-villains-input').value, 'vil', '💀', state.favoriteVillains);
      saveState();
      renderAdminView();
      showToast('Favorite Heroes & Villains updated!');
    });

    document.getElementById('m-poster')?.addEventListener('input', (e) => {
      const prev = document.getElementById('m-preview-img');
      if (prev) prev.src = resolvePoster(e.target.value, document.getElementById('m-title').value || 'PREVIEW', 'POSTER');
    });

    container.querySelectorAll('[data-amf]').forEach((btn) => {
      btn.addEventListener('click', () => { adminMovieFilter = btn.dataset.amf; renderAdminTabContent(); });
    });

    const mSearch = document.getElementById('admin-movie-search');
    mSearch?.addEventListener('input', (e) => {
      adminMovieQuery = e.target.value;
      const pos = mSearch.selectionStart;
      renderAdminTabContent();
      const ref = document.getElementById('admin-movie-search');
      ref?.focus();
      ref?.setSelectionRange(pos, pos);
    });

    document.getElementById('admin-movie-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: editing ? editing.id : `mov-${Date.now()}`,
        title: document.getElementById('m-title').value.trim(),
        type: document.getElementById('m-type').value,
        year: Number(document.getElementById('m-year').value) || 2024,
        rating: Number(document.getElementById('m-rating').value) || 8,
        posterUrl: document.getElementById('m-poster').value.trim(),
        wikiTitle: editing?.wikiTitle || '',
        favorite: document.getElementById('m-fav').checked
      };
      state.movies = editing
        ? state.movies.map((m) => (m.id === editing.id ? payload : m))
        : [payload, ...state.movies];
      editingItemId = null;
      saveState();
      renderAdminView();
      showToast('Movie/Series saved!');
    });

    document.getElementById('m-cancel')?.addEventListener('click', () => { editingItemId = null; renderAdminView(); });
    container.querySelectorAll('[data-toggle-mov-fav]').forEach((b) => {
      b.addEventListener('click', () => {
        const target = state.movies.find((m) => m.id === b.dataset.toggleMovFav);
        if (target) { target.favorite = !target.favorite; saveState(); renderAdminView(); }
      });
    });
    container.querySelectorAll('[data-edit-mov]').forEach((b) => b.addEventListener('click', () => { editingItemId = b.dataset.editMov; renderAdminView(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    container.querySelectorAll('[data-del-mov]').forEach((b) => b.addEventListener('click', () => {
      state.movies = state.movies.filter((m) => m.id !== b.dataset.delMov);
      saveState();
      renderAdminView();
    }));
  }

  function renderAdminSongs(container) {
    const editing = editingItemId ? state.songs.find((s) => s.id === editingItemId) : null;
    const artists = (state.favoriteArtists || []).join(', ');
    container.innerHTML = `
      <div class="card" style="margin-bottom: 1.25rem;">
        <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">Favorite Artists</h3>
        <form id="admin-artists-form" style="display:flex;gap:0.65rem;flex-wrap:wrap;align-items:center;">
          <input id="artists-list-input" class="input" style="flex:1;min-width:240px;" value="${escapeHtml(artists)}" placeholder="Imagine Dragons, A. R. Rahman, Anirudh..." />
          <button type="submit" class="btn btn-secondary btn-sm">Save Artists</button>
        </form>
      </div>

      <div class="card" style="margin-bottom: 1.25rem;">
        <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">${editing ? 'Edit Song' : 'Add Favorite Song'}</h3>
        <form id="admin-song-form" class="form-grid">
          <div class="form-row-2">
            <div class="field"><label>Track Title</label><input id="s-title" class="input" required value="${escapeHtml(editing?.title || '')}" /></div>
            <div class="field"><label>Artist</label><input id="s-artist" class="input" required value="${escapeHtml(editing?.artist || '')}" /></div>
          </div>
          <div class="form-row-2">
            <div class="field"><label>Genre / Vibe Tag</label><input id="s-vibe" class="input" value="${escapeHtml(editing?.vibe || '')}" /></div>
            <div class="field"><label>Album Art URL (optional)</label><input id="s-art" class="input" value="${escapeHtml(editing?.artUrl || '')}" /></div>
            <div class="field"><label>Spotify / YouTube URL</label><input id="s-url" class="input" value="${escapeHtml(editing?.url || '')}" /></div>
          </div>
          <div style="display:flex; gap:0.6rem;">
            <button type="submit" class="btn btn-primary btn-sm">${editing ? 'Update' : 'Add Song'}</button>
            ${editing ? '<button type="button" id="s-cancel" class="btn btn-secondary btn-sm">Cancel</button>' : ''}
          </div>
        </form>
      </div>

      <div class="admin-list">
        ${state.songs.map((s) => {
          const art = resolvePoster(s.artUrl, s.title, 'TRACK');
          const fallback = makeComicPoster(s.title, 'TRACK');
          return `
            <div class="admin-item-row">
              <div class="admin-item-main">
                <img class="admin-thumb admin-thumb-sq" src="${art}" alt="${escapeHtml(s.title)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${fallback}'" />
                <div class="admin-item-info">
                  <div class="admin-item-title">${escapeHtml(s.title)}</div>
                  <div class="admin-item-meta">
                    <span style="font-size:0.84rem;color:var(--text-muted);">${escapeHtml(s.artist)}</span>
                    <span class="badge">${escapeHtml(s.vibe)}</span>
                  </div>
                </div>
              </div>
              <div class="admin-item-actions">
                <button class="btn btn-secondary btn-sm" data-edit-song="${s.id}">Edit</button>
                <button class="btn btn-danger btn-sm" data-del-song="${s.id}">Delete</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('admin-artists-form').addEventListener('submit', (e) => {
      e.preventDefault();
      state.favoriteArtists = document.getElementById('artists-list-input').value.split(',').map((a) => a.trim()).filter(Boolean);
      saveState();
      renderAdminView();
      showToast('Favorite artists updated!');
    });

    document.getElementById('admin-song-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: editing ? editing.id : `song-${Date.now()}`,
        title: document.getElementById('s-title').value.trim(),
        artist: document.getElementById('s-artist').value.trim(),
        vibe: document.getElementById('s-vibe').value.trim() || 'Vibe',
        artUrl: document.getElementById('s-art').value.trim(),
        wikiTitle: editing?.wikiTitle || '',
        url: document.getElementById('s-url').value.trim()
      };
      state.songs = editing
        ? state.songs.map((s) => (s.id === editing.id ? payload : s))
        : [payload, ...state.songs];
      editingItemId = null;
      saveState();
      renderAdminView();
      showToast('Song saved!');
    });

    document.getElementById('s-cancel')?.addEventListener('click', () => { editingItemId = null; renderAdminView(); });
    container.querySelectorAll('[data-edit-song]').forEach((b) => b.addEventListener('click', () => { editingItemId = b.dataset.editSong; renderAdminView(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));
    container.querySelectorAll('[data-del-song]').forEach((b) => b.addEventListener('click', () => {
      state.songs = state.songs.filter((s) => s.id !== b.dataset.delSong);
      saveState();
      renderAdminView();
    }));
  }

  function renderAdminSocials(container) {
    const editing = editingItemId ? state.socials.find((s) => s.id === editingItemId) : null;
    container.innerHTML = `
      <div class="card" style="margin-bottom: 1.25rem;">
        <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">${editing ? 'Edit Social Link' : 'Add Social Link'}</h3>
        <form id="admin-social-form" class="form-grid">
          <div class="form-row-2">
            <div class="field"><label>Platform</label><input id="soc-plat" class="input" required value="${escapeHtml(editing?.platform || '')}" /></div>
            <div class="field"><label>Username / Handle</label><input id="soc-user" class="input" required value="${escapeHtml(editing?.username || '')}" /></div>
            <div class="field"><label>URL</label><input id="soc-url" class="input" value="${escapeHtml(editing?.url || '')}" /></div>
            <div class="field"><label>Icon (Emoji)</label><input id="soc-icon" class="input" value="${escapeHtml(editing?.icon || '🔗')}" /></div>
          </div>
          <div style="display:flex; gap:0.6rem;">
            <button type="submit" class="btn btn-primary btn-sm">${editing ? 'Update' : 'Add Social'}</button>
            ${editing ? '<button type="button" id="soc-cancel" class="btn btn-secondary btn-sm">Cancel</button>' : ''}
          </div>
        </form>
      </div>
      <div class="admin-list">
        ${state.socials.map((s) => {
          const brand = getSocialBrand(s.platform, s.icon);
          return `
            <div class="admin-item-row">
              <div class="admin-item-main">
                <div class="social-icon-orb" style="width:46px;height:46px;border-radius:12px;">${brand.svg}</div>
                <div class="admin-item-info">
                  <div class="admin-item-title">${escapeHtml(s.platform)}</div>
                  <div class="admin-item-meta">
                    <span class="badge">${escapeHtml(s.username)}</span>
                    <span style="font-size:0.76rem;color:var(--text-muted);">${escapeHtml(s.url)}</span>
                  </div>
                </div>
              </div>
              <div class="admin-item-actions">
                <button class="btn btn-secondary btn-sm" data-edit-soc="${s.id}">Edit</button>
                <button class="btn btn-danger btn-sm" data-del-soc="${s.id}">Delete</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('admin-social-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const payload = {
        id: editing ? editing.id : `soc-${Date.now()}`,
        platform: document.getElementById('soc-plat').value.trim(),
        username: document.getElementById('soc-user').value.trim(),
        url: document.getElementById('soc-url').value.trim(),
        icon: document.getElementById('soc-icon').value.trim() || '🔗'
      };
      state.socials = editing
        ? state.socials.map((s) => (s.id === editing.id ? payload : s))
        : [...state.socials, payload];
      editingItemId = null;
      saveState();
      renderAdminView();
      showToast('Social link saved!');
    });

    document.getElementById('soc-cancel')?.addEventListener('click', () => { editingItemId = null; renderAdminView(); });
    container.querySelectorAll('[data-edit-soc]').forEach((b) => b.addEventListener('click', () => { editingItemId = b.dataset.editSoc; renderAdminView(); }));
    container.querySelectorAll('[data-del-soc]').forEach((b) => b.addEventListener('click', () => {
      state.socials = state.socials.filter((s) => s.id !== b.dataset.delSoc);
      saveState();
      renderAdminView();
    }));
  }

  function renderAdminBackup(container) {
    container.innerHTML = `
      <div class="about-grid">
        <div class="card">
          <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">Change Admin Credentials</h3>
          <form id="admin-pass-form" class="form-grid">
            <div class="field"><label>Username</label><input id="new-admin-user" class="input" required value="${escapeHtml(state.auth.username)}" /></div>
            <div class="field"><label>New Password</label><input id="new-admin-pass" class="input" type="password" required placeholder="Enter new password" /></div>
            <button type="submit" class="btn btn-primary btn-sm" style="width:fit-content;">Generate SHA-256 &amp; Save</button>
          </form>
          <p style="margin-top: 0.75rem; font-size: 0.82rem; color: var(--text-muted); word-break: break-all;">
            Current Hash: <code>${escapeHtml(state.auth.passwordHash)}</code>
          </p>
        </div>

        <div class="card">
          <h3 style="font-family: var(--font-heading); margin-bottom: 0.85rem;">JSON Export &amp; Import</h3>
          <div style="display:flex; flex-wrap:wrap; gap:0.6rem; margin-bottom: 1rem;">
            <button id="export-json-btn" class="btn btn-primary btn-sm">Export JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
              Import .json File
              <input id="import-json-file" type="file" accept=".json,application/json" style="display:none;" />
            </label>
            <button id="reset-default-btn" class="btn btn-danger btn-sm">Reset to Defaults</button>
            <button id="reset-views-btn" class="btn btn-secondary btn-sm">Reset Views (0)</button>
          </div>
          <div class="field">
            <label>Or Paste JSON Directly</label>
            <textarea id="import-json-text" class="textarea" rows="4" placeholder="Paste exported JSON here..."></textarea>
          </div>
          <button id="import-json-paste-btn" class="btn btn-secondary btn-sm" style="margin-top: 0.6rem;">Apply Pasted JSON</button>
        </div>
      </div>
    `;

    document.getElementById('admin-pass-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const newUser = document.getElementById('new-admin-user').value.trim();
      const newPass = document.getElementById('new-admin-pass').value;
      try {
        state.auth.username = newUser;
        state.auth.passwordHash = await sha256Hex(newPass);
        saveState();
        renderAdminView();
        showToast('Credentials & SHA-256 hash updated!');
      } catch (err) {
        showToast(err.message);
      }
    });

    document.getElementById('export-json-btn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'spidey-portfolio-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported spidey-portfolio-backup.json');
    });

    document.getElementById('import-json-file').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = { ...cloneDefault(), ...parsed };
          saveState();
          renderAdminView();
          showToast('JSON imported successfully!');
        } catch {
          showToast('Invalid JSON file.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('import-json-paste-btn').addEventListener('click', () => {
      try {
        const parsed = JSON.parse(document.getElementById('import-json-text').value);
        state = { ...cloneDefault(), ...parsed };
        saveState();
        renderAdminView();
        showToast('Pasted JSON applied!');
      } catch {
        showToast('Invalid JSON syntax.');
      }
    });

    document.getElementById('reset-default-btn').addEventListener('click', () => {
      state = cloneDefault();
      saveState();
      renderAdminView();
      showToast('Reset to default Spidey data.');
    });

    document.getElementById('reset-views-btn').addEventListener('click', () => {
      const zero = { count: 0, lastViewedAt: null };
      try {
        localStorage.setItem(VIEWS_STORAGE_KEY, JSON.stringify(zero));
        if (viewsChannel) viewsChannel.postMessage(zero);
      } catch {}
      renderAdminView();
      showToast('View counter reset to 0.');
    });
  }

  // ---------- Boot ----------
  window.addEventListener('hashchange', syncRouteView);
  window.addEventListener('popstate', syncRouteView);
  window.addEventListener('storage', (e) => {
    if (e.key === VIEWS_STORAGE_KEY && isAdminRoute() && isAdminAuthenticated) {
      refreshAdminLiveViewUI(true);
    }
  });
  if (viewsChannel) {
    viewsChannel.onmessage = () => {
      if (isAdminRoute() && isAdminAuthenticated) refreshAdminLiveViewUI(true);
    };
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.title = 'spidey';
    if (!isAdminRoute() && !visitRecordedForLoad) {
      visitRecordedForLoad = true;
      recordSiteView();
    }
    initHangingSpider();
    initWebCanvas();
    runPreloader();
    renderNavbar();
    syncRouteView();
  });
})();
