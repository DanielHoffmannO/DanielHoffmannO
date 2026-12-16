'use strict';

const CONFIG = Object.freeze({
  github: {
    username: 'DanielHoffmannO',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/daniel-hoffmann-bonicio/',
    email: 'daniel2001hoffmann@outlook.com',
  },
  terminal: {
    user: 'daniel',
    host: 'portfolio',
  },
  chat: {
    api: 'https://daniel-chat-api.vercel.app/',
    healthTimeoutMs: 3000,
  },
});

const CHAT_HEALTH_CACHE_KEY = 'chat_health';
const CHAT_HEALTH_CACHE_TTL = 30000;

let chatHealthPromise;
function checkChatHealth() {
  return chatHealthPromise || (chatHealthPromise = fetchChatHealth());
}

function fetchChatHealth() {
  try {
    const cached = sessionStorage.getItem(CHAT_HEALTH_CACHE_KEY);
    if (cached) {
      const { ok, ts } = JSON.parse(cached);
      if (Date.now() - ts < CHAT_HEALTH_CACHE_TTL) {
        return ok ? Promise.resolve(true) : Promise.reject(new Error('unhealthy'));
      }
    }
  } catch (_) {}

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CONFIG.chat.healthTimeoutMs);
  return fetch(CONFIG.chat.api + 'api/health', { signal: ctrl.signal })
    .then((r) => {
      if (!r.ok) throw new Error('unhealthy');
      cacheChatHealth(true);
      return true;
    })
    .catch((err) => {
      cacheChatHealth(false);
      throw err;
    })
    .finally(() => clearTimeout(timer));
}

function cacheChatHealth(ok) {
  try {
    sessionStorage.setItem(CHAT_HEALTH_CACHE_KEY, JSON.stringify({ ok, ts: Date.now() }));
  } catch (_) {}
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

const TRANSLATIONS = Object.freeze({
  pt: {
    'nav.home': 'home',
    'nav.sobre': 'sobre',
    'nav.projetos': 'projetos',
    'nav.servidor': 'servidor',
    'nav.certificados': 'certificados',
    'nav.contato': 'contato',
    'home.title': 'DANIEL HOFFMANN — Desenvolvedor Full Stack',
    'home.desc': 'Desenvolvedor Full Stack C#/.NET. Sistema de crédito de 200+ lojas na Havan.<br>Pós-graduação em <strong class="text-amber">Engenharia da Computação</strong> (em andamento) e Gestão de Projetos.<br>Vice-campeão mundial de robótica (FLL, 2013).',
    'sobre.resumo': 'Desenvolvedor Full Stack C#/.NET há <span class="highlight-green"><span data-year-from="2021"></span> anos</span> na Havan, no sistema de crédito usado por <span class="highlight-amber">200+ lojas</span> físicas: análise, limite, cobrança, cartões e biometria. Atuo na migração do monólito para microsserviços com ASP.NET Core e RabbitMQ, em APIs REST para lojas, app mobile e bureaus de crédito, e em interfaces com React, Angular e Blazor.',
    'sobre.formacao': '<strong>Pós-graduação em Engenharia da Computação (em andamento) e em Gestão de Projetos</strong> (UNINTER). Graduado em <strong>Análise e Desenvolvimento de Sistemas</strong> (UNINTER). Técnico em Eletromecânica (Senai).',
    'sobre.exp.title': '# ---- experiência profissional ----',
    'sobre.exp.cargo': 'Programador de Software - Havan',
    'sobre.exp.desc': 'Mantenho o sistema de crédito e a biometria na liberação de crédito. Testes unitários e de integração, code review, Docker, Rancher, CI/CD, Datadog e Grafana. Criei um servidor MCP que reúne os projetos do time.',
    'sobre.form.title': '# ---- formação ----',
    'sobre.stack.title': '# ---- stack técnica ----',
    'sobre.robo.title': '# ---- conquistas internacionais ----',
    'contato.cta': 'Tem uma proposta ou projeto em mente? Mande um e-mail.',
    'contato.cta.link': '>> enviar e-mail para daniel2001hoffmann@outlook.com',
    'repos.loading': 'buscando repos...',
    'repos.empty': 'Nenhum repositório encontrado',
    'repos.error.rate': '[ERR] GitHub API rate limit exceeded. Tente novamente em alguns minutos.',
    'repos.error.generic': '[ERR] Falha ao comunicar com GitHub API.',
  },
  en: {
    'nav.home': 'home',
    'nav.sobre': 'about',
    'nav.projetos': 'projects',
    'nav.servidor': 'server',
    'nav.certificados': 'certificates',
    'nav.contato': 'contact',
    'home.title': 'DANIEL HOFFMANN — Full Stack Developer',
    'home.desc': 'Full Stack Developer (C#/.NET). Credit system for 200+ stores at Havan.<br>Postgraduate studies in <strong class="text-amber">Computer Engineering</strong> (in progress) and Project Management.<br>World robotics runner-up (FLL, 2013).',
    'sobre.resumo': 'Full Stack Developer (C#/.NET) with <span class="highlight-green"><span data-year-from="2021"></span> years</span> at Havan, working on the credit system used by <span class="highlight-amber">200+ physical stores</span>: credit analysis, limits, billing, cards, and biometrics. I work on the monolith-to-microservices migration with ASP.NET Core and RabbitMQ, on REST APIs for stores, the mobile app, and credit bureaus, and on interfaces with React, Angular, and Blazor.',
    'sobre.formacao': '<strong>Postgraduate studies in Computer Engineering (in progress) and Project Management</strong> (UNINTER). Degree in <strong>Systems Analysis and Development</strong> (UNINTER). Electromechanics Technician (Senai).',
    'sobre.exp.title': '# ---- professional experience ----',
    'sobre.exp.cargo': 'Software Developer - Havan',
    'sobre.exp.desc': 'I maintain the credit system and the biometrics used in credit approval. Unit and integration tests, code review, Docker, Rancher, CI/CD, Datadog, and Grafana. I built an MCP server that brings together the team\'s projects.',
    'sobre.form.title': '# ---- education ----',
    'sobre.stack.title': '# ---- tech stack ----',
    'sobre.robo.title': '# ---- international achievements ----',
    'contato.cta': 'Have a proposal or project in mind? Send an email.',
    'contato.cta.link': '>> send email to daniel2001hoffmann@outlook.com',
    'repos.loading': 'fetching repos...',
    'repos.empty': 'No repositories found',
    'repos.error.rate': '[ERR] GitHub API rate limit exceeded. Try again in a few minutes.',
    'repos.error.generic': '[ERR] Failed to communicate with GitHub API.',
  },
});

function initLayout() {
  const page = document.body.dataset.page || '';
  const path = document.body.dataset.path || '~';
  const user = CONFIG.terminal.user;
  const host = CONFIG.terminal.host;

  const nav = [
    { href: 'index.html', label: 'home', id: 'home', i18n: 'nav.home' },
    { href: 'sobre.html', label: 'sobre', id: 'sobre', i18n: 'nav.sobre' },
    { href: 'projetos.html', label: 'projetos', id: 'projetos', i18n: 'nav.projetos' },
    { href: 'servidor.html', label: 'servidor', id: 'servidor', i18n: 'nav.servidor' },
    { href: 'certificados.html', label: 'certificados', id: 'certificados', i18n: 'nav.certificados' },
    { href: 'contato.html', label: 'contato', id: 'contato', i18n: 'nav.contato' },
  ];

  // Chat IA: só aparece se o serviço estiver online
  checkChatHealth()
    .then(() => addChatLink('chat.html'))
    .catch(() => {});

  const navLinks = nav.map((n) => {
    const active = n.id === page;
    return `<a href="${n.href}" data-i18n="${n.i18n}"${active ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`;
  }).join('\n      ');

  const header = document.createElement('header');
  header.className = 'top-bar';
  header.setAttribute('role', 'banner');
  header.innerHTML = `
    <div class="prompt-left" aria-hidden="true">
      <span class="user">${user}</span><span class="sep">@</span><span class="host">${host}</span><span class="sep">:</span><span class="path">${path}</span>
    </div>
    <nav class="top-bar-nav" aria-label="Navegação principal">
      ${navLinks}
    </nav>
    <div class="top-bar-actions">
      <button id="langBtn" class="action-btn" onclick="toggleLang()" aria-label="Trocar idioma">EN</button>
      <button id="themeBtn" class="action-btn" onclick="toggleTheme()" aria-label="Trocar tema">☀️</button>
      <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="sideNav" aria-label="Abrir menu">menu</button>
    </div>`;

  const sideNav = document.createElement('nav');
  sideNav.className = 'side-nav';
  sideNav.id = 'sideNav';
  sideNav.setAttribute('aria-label', 'Menu mobile');
  sideNav.innerHTML = navLinks;

  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.setAttribute('role', 'contentinfo');
  footer.innerHTML = `<p>&copy; ${new Date().getFullYear()} — Daniel Hoffmann</p>`;

  document.body.prepend(sideNav);
  document.body.prepend(header);
  document.body.appendChild(footer);
}

function addChatLink(url) {
  const link = document.createElement('a');
  link.href = url;
  link.textContent = 'chat-ia';

  const topNav = document.querySelector('.top-bar-nav');
  if (topNav) topNav.appendChild(link);

  const sideNav = document.getElementById('sideNav');
  if (sideNav) sideNav.appendChild(link.cloneNode(true));

  const homeLink = document.getElementById('chat-link');
  if (homeLink) homeLink.style.display = '';
}

function getSavedTheme() {
  try { return localStorage.getItem('theme'); } catch (_) { return null; }
}

function initTheme() {
  const saved = getSavedTheme();
  const prefersLight = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(saved || (prefersLight ? 'light' : 'dark'));
  if (window.matchMedia) {
    matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (!getSavedTheme()) applyTheme(e.matches ? 'light' : 'dark');
    });
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('theme', next); } catch (_) {}
  return next;
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('themeBtn');
  if (btn) {
    btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', String(theme === 'light'));
  }
}

let currentLang = 'pt';

function initI18n() {
  const saved = localStorage.getItem('lang') || 'pt';
  applyLang(saved);
}

function toggleLang() {
  const next = currentLang === 'pt' ? 'en' : 'pt';
  applyLang(next);
  localStorage.setItem('lang', next);
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang === 'pt' ? 'pt-br' : 'en');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const text = TRANSLATIONS[lang][key];
    if (text) el.innerHTML = text;
  });

  // Textos com a versão em inglês no próprio HTML (data-en)
  document.querySelectorAll('[data-en]').forEach((el) => {
    if (el.dataset.pt === undefined) el.dataset.pt = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.pt;
  });

  // Links que mudam de destino em inglês (data-en-href)
  document.querySelectorAll('[data-en-href]').forEach((el) => {
    if (el.dataset.ptHref === undefined) el.dataset.ptHref = el.getAttribute('href');
    el.setAttribute('href', lang === 'en' ? el.dataset.enHref : el.dataset.ptHref);
  });

  if (typeof initDynamicYears === 'function') initDynamicYears();
  document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));

  const btn = document.getElementById('langBtn');
  if (btn) btn.textContent = lang === 'pt' ? 'EN' : 'PT';
}

function t(key) {
  return TRANSLATIONS[currentLang][key] || key;
}

function initMenu() {
  const btn = document.getElementById('menuBtn');
  const nav = document.getElementById('sideNav');

  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.textContent = isOpen ? 'close' : 'menu';
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu(btn, nav));
  });

  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('open')) return;
    if (nav.contains(e.target) || btn.contains(e.target)) return;
    closeMenu(btn, nav);
  });
}

function closeMenu(btn, nav) {
  nav.classList.remove('open');
  btn.textContent = 'menu';
  btn.setAttribute('aria-expanded', 'false');
}

function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach((el) => observer.observe(el));
}

initLayout();
initTheme();
initI18n();
initDynamicYears();
initMenu();
initReveal();
if (typeof initRepos === 'function') initRepos();
if (typeof initCerts === 'function') initCerts();
initContactLinks();

function initContactLinks() {
  const linkedin = document.getElementById('ciLinkedin');
  const github = document.getElementById('ciGithub');

  if (linkedin) linkedin.href = CONFIG.social.linkedin;
  if (github) github.href = `https://github.com/${CONFIG.github.username}`;
}

function initDynamicYears() {
  const now = new Date().getFullYear();
  document.querySelectorAll('[data-year-from]').forEach((el) => {
    const from = parseInt(el.getAttribute('data-year-from'));
    el.textContent = now - from;
  });
}

// Easter egg: comandos no console do navegador (digite portfolio.help())
window.portfolio = Object.freeze({
  help() {
    console.log('%cComandos: portfolio.help() whoami() theme([dark|light]) clear() contact()', 'color:#00ff41');
  },
  whoami() {
    console.log(`${CONFIG.terminal.user}@${CONFIG.terminal.host} — Desenvolvedor Full Stack (C#/.NET)`);
  },
  theme(name) {
    const cur = document.documentElement.getAttribute('data-theme');
    if (name === 'dark' || name === 'light') { if (name !== cur) toggleTheme(); } else toggleTheme();
    console.log('tema:', document.documentElement.getAttribute('data-theme'));
  },
  clear() { console.clear(); },
  contact() { console.log(CONFIG.social.email, CONFIG.social.linkedin); },
});
console.log('%c$ portfolio.help()', 'color:#00ff41;font-family:monospace');
