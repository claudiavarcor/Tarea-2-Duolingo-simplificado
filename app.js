/**
 * Diario de Estudio — app.js
 * Lógica pura en Vanilla JavaScript sin dependencias ni compiladores.
 * Paleta cromática oficial Duolingo & Mascota Duo reactiva.
 */

(function () {
  'use strict';

  // Claves de almacenamiento en localStorage
  const STORAGE_KEY_SESSIONS = 'diario_estudio_sessions';
  const STORAGE_KEY_THEME = 'diario_estudio_theme';

  // Referencias al DOM
  const elements = {
    // Formulario e inputs
    form: document.getElementById('session-form'),
    inputDate: document.getElementById('session-date'),
    inputTopic: document.getElementById('session-topic'),
    inputMinutes: document.getElementById('session-minutes'),
    topicError: document.getElementById('topic-error'),
    minutesError: document.getElementById('minutes-error'),

    // Widget Hero de Racha
    streakWidget: document.getElementById('streak-widget'),
    streakMascotContainer: document.getElementById('streak-mascot-container'),
    streakFlame: document.getElementById('streak-flame'),
    streakCount: document.getElementById('streak-count'),
    streakLabel: document.getElementById('streak-label'),
    streakBadge: document.getElementById('streak-badge'),

    // Header mascot
    headerMascot: document.getElementById('header-mascot'),

    // Feed de historial
    sessionList: document.getElementById('session-list'),
    sessionCounter: document.getElementById('session-counter'),

    // Tema
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon')
  };

  /**
   * Genera el SVG de Duo el Búho de Duolingo con distintas expresiones
   * @param {'celebrating' | 'motivating' | 'sleeping' | 'reading'} expression
   */
  function getDuoOwlSVG(expression = 'celebrating', extraClass = '') {
    // Expresión por defecto: celebrando con ojos brillantes
    let eyesMarkup = `
      <!-- Ojos abiertos y felices -->
      <circle cx="43" cy="46" r="19" fill="#46A302"/>
      <circle cx="77" cy="46" r="19" fill="#46A302"/>
      <circle cx="43" cy="46" r="15" fill="#FFFFFF"/>
      <circle cx="77" cy="46" r="15" fill="#FFFFFF"/>
      <circle cx="45" cy="46" r="8" fill="#3C3C3C"/>
      <circle cx="75" cy="46" r="8" fill="#3C3C3C"/>
      <circle cx="42" cy="43" r="3.5" fill="#FFFFFF"/>
      <circle cx="72" cy="43" r="3.5" fill="#FFFFFF"/>
    `;

    let accessories = '';

    if (expression === 'motivating') {
      // Duo atento / alerta con gota de sudor o chispa de ánimo
      eyesMarkup = `
        <circle cx="43" cy="46" r="19" fill="#46A302"/>
        <circle cx="77" cy="46" r="19" fill="#46A302"/>
        <circle cx="43" cy="46" r="15" fill="#FFFFFF"/>
        <circle cx="77" cy="46" r="15" fill="#FFFFFF"/>
        <circle cx="46" cy="45" r="9" fill="#3C3C3C"/>
        <circle cx="74" cy="45" r="9" fill="#3C3C3C"/>
        <circle cx="44" cy="42" r="3" fill="#FFFFFF"/>
        <circle cx="72" cy="42" r="3" fill="#FFFFFF"/>
      `;
      accessories = `
        <!-- Gota de esfuerzo animada -->
        <path d="M96 32 C96 26 90 22 90 22 C90 22 84 26 84 32 C84 35 87 38 90 38 C93 38 96 35 96 32 Z" fill="#1CB0F6"/>
      `;
    } else if (expression === 'reading' || expression === 'sleeping') {
      // Duo leyendo pacientemente
      eyesMarkup = `
        <circle cx="43" cy="46" r="19" fill="#46A302"/>
        <circle cx="77" cy="46" r="19" fill="#46A302"/>
        <circle cx="43" cy="46" r="15" fill="#FFFFFF"/>
        <circle cx="77" cy="46" r="15" fill="#FFFFFF"/>
        <!-- Ojos sonrientes curvados (^_^) -->
        <path d="M35 48 C37 42 49 42 51 48" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>
        <path d="M69 48 C71 42 83 42 85 48" stroke="#3C3C3C" stroke-width="4" stroke-linecap="round"/>
      `;
      accessories = `
        <!-- Libro abierto en sus alitas -->
        <rect x="36" y="86" width="22" height="20" rx="3" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="2"/>
        <rect x="62" y="86" width="22" height="20" rx="3" fill="#FFFFFF" stroke="#E5E5E5" stroke-width="2"/>
        <path d="M58 86 L58 106" stroke="#1CB0F6" stroke-width="4" stroke-linecap="round"/>
      `;
    }

    return `
      <svg class="duo-mascot ${extraClass}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Patitas -->
        <ellipse cx="44" cy="110" rx="14" ry="6" fill="#FF9600"/>
        <ellipse cx="76" cy="110" rx="14" ry="6" fill="#FF9600"/>
        <!-- Cuerpo -->
        <rect x="20" y="24" width="80" height="84" rx="40" fill="#58CC02"/>
        <rect x="24" y="28" width="72" height="76" rx="36" fill="#61E002"/>
        <!-- Pancita -->
        <path d="M38 68C38 54 82 54 82 68C82 88 74 98 60 98C46 98 38 88 38 68Z" fill="#78D824"/>
        <!-- Alitas -->
        <path d="M20 54C12 62 12 78 20 86C23 80 23 62 20 54Z" fill="#46A302"/>
        <path d="M100 54C108 62 108 78 100 86C97 80 97 62 100 54Z" fill="#46A302"/>
        ${eyesMarkup}
        <!-- Pico anaranjado Duolingo -->
        <path d="M60 48L49 58H71L60 48Z" fill="#FF9600"/>
        <path d="M60 64L49 58H71L60 64Z" fill="#E58500"/>
        ${accessories}
      </svg>
    `;
  }

  /**
   * Obtiene la fecha local en formato estándar YYYY-MM-DD
   */
  function getLocalDateString(dateObj = new Date()) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Crea un objeto Date seguro en la zona horaria local a partir de 'YYYY-MM-DD'
   */
  function parseLocalDate(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  /**
   * Carga las sesiones de localStorage
   */
  function loadSessions() {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SESSIONS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error al leer de localStorage:', e);
      return [];
    }
  }

  /**
   * Guarda las sesiones en localStorage
   */
  function saveSessions(sessions) {
    try {
      localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(sessions));
    } catch (e) {
      console.error('Error al persistir en localStorage:', e);
    }
  }

  /**
   * Calcula la racha según las reglas del proyecto:
   * 1. Un día cuenta si tiene al menos 1 sesión.
   * 2. Días consecutivos con sesión que terminan hoy.
   * 3. Si hoy todavía no ha estudiado pero ayer sí, la racha sigue viva.
   */
  function calculateStreak(sessions) {
    if (!sessions || sessions.length === 0) {
      return { count: 0, status: 'broken' };
    }

    const dateSet = new Set(sessions.map(s => s.date));

    const today = new Date();
    const todayStr = getLocalDateString(today);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateString(yesterday);

    const hasToday = dateSet.has(todayStr);
    const hasYesterday = dateSet.has(yesterdayStr);

    if (!hasToday && !hasYesterday) {
      return { count: 0, status: 'broken' };
    }

    let checkDate = hasToday ? new Date(today) : new Date(yesterday);
    let count = 0;

    while (true) {
      const checkStr = getLocalDateString(checkDate);
      if (dateSet.has(checkStr)) {
        count++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    const status = hasToday ? 'active' : 'at-risk';
    return { count, status };
  }

  /**
   * Renderiza el Widget Hero de la Racha con el Búho Duo reactivo
   */
  function renderStreak(sessions) {
    const { count, status } = calculateStreak(sessions);

    if (!elements.streakWidget) return;

    // Reset de clases
    elements.streakWidget.classList.remove('streak-hero--active', 'streak-hero--at-risk', 'streak-hero--broken');
    if (elements.streakFlame) {
      elements.streakFlame.classList.remove('streak-hero__flame--dimmed');
    }
    if (elements.streakBadge) {
      elements.streakBadge.classList.remove('streak-hero__badge--warning', 'streak-hero__badge--neutral');
    }

    if (elements.streakCount) {
      elements.streakCount.textContent = count;
    }
    if (elements.streakLabel) {
      elements.streakLabel.textContent = count === 1 ? 'Día de racha' : 'Días de racha';
    }

    if (status === 'active') {
      elements.streakWidget.classList.add('streak-hero--active');
      if (elements.streakBadge) {
        elements.streakBadge.textContent = '🔥 ¡Racha asegurada por hoy!';
      }
      if (elements.streakMascotContainer) {
        elements.streakMascotContainer.innerHTML = getDuoOwlSVG('celebrating', 'duo-mascot--hero');
      }
    } else if (status === 'at-risk') {
      elements.streakWidget.classList.add('streak-hero--at-risk');
      if (elements.streakBadge) {
        elements.streakBadge.classList.add('streak-hero__badge--warning');
        elements.streakBadge.textContent = '⚠️ Racha en pausa: ¡estudia hoy para no perderla!';
      }
      if (elements.streakMascotContainer) {
        elements.streakMascotContainer.innerHTML = getDuoOwlSVG('motivating', 'duo-mascot--hero');
      }
    } else {
      elements.streakWidget.classList.add('streak-hero--broken');
      if (elements.streakFlame) {
        elements.streakFlame.classList.add('streak-hero__flame--dimmed');
      }
      if (elements.streakBadge) {
        elements.streakBadge.classList.add('streak-hero__badge--neutral');
        elements.streakBadge.textContent = 'Comienza hoy tu primera sesión';
      }
      if (elements.streakMascotContainer) {
        elements.streakMascotContainer.innerHTML = getDuoOwlSVG('reading', 'duo-mascot--hero');
      }
    }
  }

  /**
   * Formatea una fecha YYYY-MM-DD en texto amigable
   */
  function formatSessionDate(dateStr) {
    const todayStr = getLocalDateString(new Date());

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateString(yesterday);

    if (dateStr === todayStr) {
      return 'Hoy';
    }
    if (dateStr === yesterdayStr) {
      return 'Ayer';
    }

    const dateObj = parseLocalDate(dateStr);
    return dateObj.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: dateObj.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
    });
  }

  /**
   * Renderiza la lista cronológica de sesiones con soporte para Empty State con Duo
   */
  function renderSessions(sessions) {
    if (!elements.sessionList) return;
    elements.sessionList.innerHTML = '';

    const count = sessions.length;
    if (elements.sessionCounter) {
      elements.sessionCounter.textContent = count === 1 ? '1 sesión' : `${count} sesiones`;
    }

    if (count === 0) {
      elements.sessionList.innerHTML = `
        <div class="empty-state">
          ${getDuoOwlSVG('reading', 'duo-mascot--empty')}
          <p class="empty-state__title">¡Duo está listo para estudiar contigo!</p>
          <p class="empty-state__description">
            Registra tu primera sesión a la izquierda para encender la racha y motivarte cada día.
          </p>
        </div>
      `;
      return;
    }

    // Ordenar de más reciente a más antigua
    const sorted = [...sessions].sort((a, b) => {
      if (b.date !== a.date) {
        return b.date.localeCompare(a.date);
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    sorted.forEach(session => {
      const article = document.createElement('article');
      article.className = 'session-item';
      article.id = `session-${session.id}`;

      const readableDate = formatSessionDate(session.date);

      article.innerHTML = `
        <div class="session-item__body">
          <div class="session-item__header">
            <time class="session-item__date" datetime="${session.date}">${readableDate}</time>
            <span class="badge-minutes">${session.minutes} min</span>
          </div>
          <h3 class="session-item__topic">${escapeHtml(session.topic)}</h3>
        </div>
        <button 
          type="button" 
          class="btn-destructive" 
          title="Eliminar sesión"
          aria-label="Eliminar sesión de ${escapeHtml(session.topic)}"
          data-id="${session.id}"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      `;

      elements.sessionList.appendChild(article);
    });
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Envío del formulario
   */
  function handleFormSubmit(e) {
    e.preventDefault();

    elements.inputTopic.classList.remove('is-invalid');
    elements.inputMinutes.classList.remove('is-invalid');
    elements.topicError.textContent = '';
    elements.minutesError.textContent = '';

    const dateVal = elements.inputDate.value.trim();
    const topicVal = elements.inputTopic.value.trim();
    const minutesVal = parseInt(elements.inputMinutes.value, 10);

    let hasError = false;

    if (!topicVal) {
      elements.inputTopic.classList.add('is-invalid');
      elements.topicError.textContent = '¡Escribe qué has estudiado!';
      hasError = true;
    }

    if (!minutesVal || isNaN(minutesVal) || minutesVal <= 0) {
      elements.inputMinutes.classList.add('is-invalid');
      elements.minutesError.textContent = 'Introduce minutos mayores que 0.';
      hasError = true;
    }

    if (!dateVal) {
      elements.inputDate.value = getLocalDateString(new Date());
    }

    if (hasError) return;

    const newSession = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
      date: dateVal || getLocalDateString(new Date()),
      topic: topicVal,
      minutes: minutesVal,
      createdAt: Date.now()
    };

    const currentSessions = loadSessions();
    currentSessions.push(newSession);
    saveSessions(currentSessions);

    renderStreak(currentSessions);
    renderSessions(currentSessions);

    elements.form.reset();
    elements.inputDate.value = getLocalDateString(new Date());
    elements.inputTopic.focus();
  }

  /**
   * Eliminar sesión
   */
  function handleListClick(e) {
    const deleteBtn = e.target.closest('.btn-destructive');
    if (!deleteBtn) return;

    const sessionId = deleteBtn.getAttribute('data-id');
    if (!sessionId) return;

    const currentSessions = loadSessions();
    const filtered = currentSessions.filter(s => s.id !== sessionId);
    saveSessions(filtered);

    renderStreak(filtered);
    renderSessions(filtered);
  }

  /**
   * Tema Claro / Oscuro Duolingo ("Night Owl")
   */
  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    const currentTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(currentTheme);

    if (elements.themeToggle) {
      elements.themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const nextTheme = isDark ? 'light' : 'dark';
        applyTheme(nextTheme);
        localStorage.setItem(STORAGE_KEY_THEME, nextTheme);
      });
    }
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (elements.themeIcon) elements.themeIcon.textContent = '☀️';
      if (elements.themeToggle) elements.themeToggle.setAttribute('aria-label', 'Cambiar a modo claro');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (elements.themeIcon) elements.themeIcon.textContent = '🌙';
      if (elements.themeToggle) elements.themeToggle.setAttribute('aria-label', 'Cambiar a modo oscuro');
    }
  }

  /**
   * Interacción lúdica con la mascota del header
   */
  function initMascotInteractions() {
    if (elements.headerMascot) {
      elements.headerMascot.addEventListener('click', () => {
        const svg = elements.headerMascot.querySelector('.duo-mascot');
        if (svg) {
          svg.classList.remove('duo-mascot--wiggle');
          void svg.offsetWidth; // Forzar reflow para reiniciar la animación
          svg.classList.add('duo-mascot--wiggle');
        }
      });
    }
  }

  /**
   * Inicialización
   */
  function init() {
    if (elements.inputDate) {
      elements.inputDate.value = getLocalDateString(new Date());
    }

    const sessions = loadSessions();
    renderStreak(sessions);
    renderSessions(sessions);

    if (elements.form) {
      elements.form.addEventListener('submit', handleFormSubmit);
    }
    if (elements.sessionList) {
      elements.sessionList.addEventListener('click', handleListClick);
    }

    initTheme();
    initMascotInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
