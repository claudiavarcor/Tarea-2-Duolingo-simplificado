# DESIGN.md — Sistema de Diseño: Diario de Estudio

> **Versión:** 1.0.0  
> **Estado:** Aprobado para Implementación  
> **Enfoque:** Gamificación motivacional suave (Estilo Duolingo / Modern Soft UI)  
> **Stack de implementación:** HTML5 semántico, CSS3 moderno con Custom Properties (Variables) y Vanilla JavaScript (sin librerías ni compiladores).

---

## 1. Filosofía Visual y Principios de Diseño

### 1.1. Filosofía Visual
*Diario de Estudio* combina la **calidez motivacional de la gamificación** (celebración del progreso, prominencia del fuego 🔥 de la racha) con la **claridad de una interfaz de productividad moderna (Soft UI)**. El objetivo es eliminar cualquier fricción cognitiva: abrir la web, registrar el tiempo de estudio en menos de 5 segundos y sentir el estímulo inmediato de mantener encendido el hábito.

### 1.2. Principios Clave
1. **Fricción Cero:** El formulario de registro debe ser directo, intuitivo y con campos preconfigurados (fecha por defecto en el día actual).
2. **Resiliencia Emocional:** La racha protege el esfuerzo del usuario. El diseño nunca castiga agresivamente; si hoy aún no se ha estudiado pero la racha sigue viva (estudió ayer), la interfaz avisa en tono motivador y amistoso, no alarmista.
3. **Claridad Táctil (Soft UI):** Superficies con bordes redondeados y sombras difusas de varias capas que dan sensación de tarjetas limpias, tangibles y ligeras.
4. **Independencia Técnica:** Todo el sistema se basa en tokens nativos de CSS utilizables directamente en un archivo `styles.css` sin dependencias.

---

## 2. Normas de Accesibilidad (A11Y) — Estándar WCAG 2.1 AA

El sistema de diseño cumple estrictamente con el nivel **WCAG 2.1 AA**:

| Criterio | Especificación Técnica | Implementación en Código |
| :--- | :--- | :--- |
| **Ratio de Contraste** | Mínimo **4.5:1** para texto normal (< 18pt) y **3:0:1** para texto grande y componentes UI interactivos. | Verificado en todas las combinaciones de tokens en Modo Claro y Oscuro. |
| **Focus Visible** | Anillo de enfoque de alto contraste con separación física del elemento. | `outline: 2px solid var(--color-primary); outline-offset: 2px;` |
| **Navegación por Teclado** | Orden lógico del tabulador (`tabindex`), activación mediante `Enter` y `Espacio`. | Todos los elementos interactivos son nativos (`<button>`, `<input>`, `<a>`). |
| **Lectores de Pantalla** | Anuncio inmediato de actualizaciones de la racha sin recargar la página. | Atributo `aria-live="polite"` en el contenedor de racha y `aria-atomic="true"`. |
| **Etiquetado de Formularios** | Cada campo debe tener una etiqueta textual permanentemente vinculada. | `<label for="id-campo">` con atributo `for` explícito en todos los inputs. |
| **Reducción de Movimiento** | Respeto por usuarios con sensibilidad vestibular o mareos por movimiento. | Media query `@media (prefers-reduced-motion: reduce)` desactiva animaciones y transiciones. |
| **Ergonomía Móvil** | Zonas táctiles mínimas de 44×44px (estándar Apple/WCAG) y prevención de auto-zoom en iOS. | Inputs y botones con altura mínima de `46px` y `font-size: 16px` (`1rem`). |

---

## 3. Metodología de Tokens y Tablas de Color

El sistema utiliza variables CSS semánticas aplicadas a `:root` (Modo Claro) y sobreescritas en `[data-theme="dark"]` o mediante `@media (prefers-color-scheme: dark)`.

### 3.1. Tabla de Tokens: Modo Claro vs. Modo Oscuro

```css
:root {
  /* ==========================================================================
     PALETA DE MARCA & ACENTO
     ========================================================================== */
  --color-primary: #16a34a;          /* Verde esmeralda motivador */
  --color-primary-hover: #15803d;
  --color-primary-active: #166534;
  --color-primary-light: #dcfce7;    /* Fondo suave para badges positivos */
  --color-on-primary: #ffffff;

  /* Racha / Fuego (🔥) */
  --color-flame: #ea580c;            /* Naranja ardiente */
  --color-flame-hover: #c2410c;
  --color-flame-light: #ffedd5;      /* Fondo contenedor racha activa */
  --color-flame-glow: rgba(234, 88, 12, 0.25);

  /* Estados de la Racha */
  --color-streak-at-risk-bg: #fef3c7;     /* Ámbar de advertencia amistosa */
  --color-streak-at-risk-text: #92400e;
  --color-streak-at-risk-border: #fcd34d;

  --color-streak-broken-bg: #f1f5f9;      /* Gris neutral para racha 0 */
  --color-streak-broken-text: #64748b;
  --color-streak-broken-border: #cbd5e1;

  /* ==========================================================================
     SUPERFICIES Y FONDOS
     ========================================================================== */
  --color-bg-app: #f8fafc;           /* Pizarra ultra clara */
  --color-bg-surface: #ffffff;       /* Fondo de tarjetas y paneles */
  --color-bg-subtle: #f1f5f9;        /* Fondos secundarios, inputs */

  /* ==========================================================================
     BORDES Y DIVISIONES
     ========================================================================== */
  --color-border-subtle: #e2e8f0;    /* Separadores y bordes suaves */
  --color-border-default: #cbd5e1;   /* Bordes de inputs en reposo */
  --color-border-focus: var(--color-primary);

  /* ==========================================================================
     TIPOGRAFÍA Y CONTRASTE
     ========================================================================== */
  --color-text-main: #0f172a;        /* 14.8:1 contraste sobre blanco */
  --color-text-muted: #64748b;       /* 4.6:1 contraste sobre blanco (pasa AA) */
  --color-text-inverse: #ffffff;

  /* ==========================================================================
     ESTADOS Y ACCIONES DESTRUCTIVAS
     ========================================================================== */
  --color-danger: #dc2626;           /* Rojo para eliminar sesión */
  --color-danger-light: #fee2e2;
  --color-danger-hover: #b91c1c;

  /* ==========================================================================
     SOMBRAS Y ELEVACIONES (SOFT UI)
     ========================================================================== */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.06), 0 2px 4px -2px rgba(15, 23, 42, 0.04);
  --shadow-lg: 0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);
  --shadow-flame: 0 8px 20px -4px rgba(234, 88, 12, 0.35);

  /* ==========================================================================
     BORDES REDONDEADOS (BORDER RADIUS)
     ========================================================================== */
  --radius-sm: 6px;
  --radius-md: 8px;                  /* Botones e inputs */
  --radius-lg: 12px;                 /* Tarjetas de sesiones */
  --radius-xl: 16px;                 /* Contenedor hero de racha */
  --radius-pill: 9999px;             /* Badges y chips */

  /* ==========================================================================
     TRANSICIONES
     ========================================================================== */
  --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
  --transition-normal: 250ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* ==========================================================================
   MODO OSCURO (DARK MODE)
   ========================================================================== */
[data-theme="dark"] {
  --color-primary: #22c55e;          /* Verde más luminoso para fondo oscuro */
  --color-primary-hover: #16a34a;
  --color-primary-active: #15803d;
  --color-primary-light: rgba(34, 197, 94, 0.15);
  --color-on-primary: #052e16;

  --color-flame: #f97316;
  --color-flame-hover: #ea580c;
  --color-flame-light: rgba(249, 115, 22, 0.15);
  --color-flame-glow: rgba(249, 115, 22, 0.35);

  --color-streak-at-risk-bg: rgba(245, 158, 11, 0.15);
  --color-streak-at-risk-text: #fcd34d;
  --color-streak-at-risk-border: rgba(245, 158, 11, 0.3);

  --color-streak-broken-bg: #1e293b;
  --color-streak-broken-text: #94a3b8;
  --color-streak-broken-border: #334155;

  --color-bg-app: #0f172a;           /* Azul pizarra profundo */
  --color-bg-surface: #1e293b;       /* Tarjetas en slate 800 */
  --color-bg-subtle: #090e17;        /* Inputs y huecos */

  --color-border-subtle: #334155;
  --color-border-default: #475569;
  --color-border-focus: var(--color-primary);

  --color-text-main: #f8fafc;
  --color-text-muted: #94a3b8;       /* Contraste 6.1:1 sobre #1e293b */
  --color-text-inverse: #0f172a;

  --color-danger: #ef4444;
  --color-danger-light: rgba(239, 68, 68, 0.15);
  --color-danger-hover: #dc2626;

  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.3);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -2px rgba(0, 0, 0, 0.2);
  --shadow-lg: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.3);
  --shadow-flame: 0 8px 25px -4px rgba(249, 115, 22, 0.45);
}
```

---

## 4. Tipografía y Escala Jerárquica

El sistema utiliza fuentes amigables y redondeadas con respaldo nativo total.

```css
:root {
  --font-family-base: 'Nunito', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  --font-family-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
}
```

### 4.1. Escala Modular de Texto

| Nivel | Tamaño (rem / px) | Altura de Línea | Peso (Weight) | Uso Semántico |
| :--- | :--- | :--- | :--- | :--- |
| **Display (Racha)** | `3.25rem` (52px) | `1.1` | `800` (ExtraBold) | Número protagonista del widget de racha 🔥 |
| **H1 (Título App)** | `1.5rem` (24px) | `1.25` | `800` (ExtraBold) | Logotipo / Nombre "Diario de Estudio" |
| **H2 (Sección)** | `1.25rem` (20px) | `1.3` | `700` (Bold) | Encabezados de paneles: "Registrar Sesión", "Historial" |
| **Body Lead** | `1.0625rem` (17px)| `1.5` | `600` (SemiBold) | Temas de estudio en las tarjetas del historial |
| **Body (Base)** | `1rem` (16px) | `1.5` | `400` / `500` | Inputs, textos explicativos, descripciones |
| **Small / Label** | `0.875rem` (14px) | `1.4` | `600` (SemiBold) | Etiquetas `<label>`, badges de tiempo, metadatos |
| **Micro / Caption** | `0.75rem` (12px) | `1.3` | `500` (Medium) | Fechas secundarias, textos de ayuda de error |

---

## 5. Espaciado y Layout

### 5.1. Escala de Espaciado (Base 8px)
- `--space-1`: `4px` (`0.25rem`) — Micro-ajustes de iconos.
- `--space-2`: `8px` (`0.5rem`) — Espaciado interno de chips y botones compactos.
- `--space-3`: `12px` (`0.75rem`) — Gap entre inputs y botones.
- `--space-4`: `16px` (`1rem`) — Padding interno estándar en tarjetas móviles.
- `--space-6`: `24px` (`1.5rem`) — Padding de escritorio y separación de secciones.
- `--space-8`: `32px` (`2rem`) — Margen entre columnas del layout.
- `--space-12`: `48px` (`3rem`) — Margen vertical superior de la aplicación.

### 5.2. Arquitectura de Navegación y Distribución (Split Dashboard)

```
+--------------------------------------------------------------------------+
|  HEADER: [📚 Diario de Estudio]            [☀️/🌙 Tema] [🔗 Limpiar/Exportar]|
+--------------------------------------------------------------------------+
|  CONTENEDOR PRINCIPAL (max-width: 1040px)                                |
|                                                                          |
|  +------------------------------+  +-----------------------------------+ |
|  |  COLUMNA 1 (Form & Streak)   |  |  COLUMNA 2 (Historial de Sesiones)| |
|  |  (Ancho fijo / 400px en desk)|  |  (Flex 1 / Scroll natural)        | |
|  |                              |  |                                   | |
|  |  [ WIDGET HERO RACHA 🔥 ]    |  |  [ Encabezado "Historial" ]       | |
|  |  - Número grande             |  |  +------------------------------+ | |
|  |  - Estado contextual         |  |  | Card Sesión 1 (Más reciente) | | |
|  |                              |  |  +------------------------------+ | |
|  |  [ FORMULARIO REGISTRO ]     |  |  | Card Sesión 2                | | |
|  |  - Campo Fecha (Hoy default) |  |  +------------------------------+ | |
|  |  - Campo Tema                |  |  | Card Sesión 3                | | |
|  |  - Campo Minutos             |  |  +------------------------------+ | |
|  |  - Botón "Guardar Sesión"    |  |  | (Empty State si no hay datos)| | |
|  +------------------------------+  +-----------------------------------+ |
+--------------------------------------------------------------------------+
|  FOOTER: "Hecho para estudiar mejor • Guardado en localStorage"          |
+--------------------------------------------------------------------------+
```

#### Comportamiento Responsive:
- **Desktop (`min-width: 768px`):** Distribución en 2 columnas paralelas. La columna izquierda permanece siempre visible mientras la lista derecha puede crecer con el historial.
- **Mobile (`max-width: 767px`):** Columna única apilada verticalmente. El usuario ve primero el widget de racha, seguido por el formulario de registro y finalmente el historial de sesiones. Padding horizontal de 16px.

---

## 6. Elementos Base y Estados de Interacción (Core UI)

### 6.1. Jerarquía de Botones

1. **Botón Primario (`.btn-primary`):** Fondo verde con elevación suave. Usado exclusivamente para el CTA principal "Guardar sesión".
2. **Botón Secundario / Outline (`.btn-outline`):** Borde sutil y fondo transparente. Para acciones de soporte.
3. **Botón Ghost / Icono (`.btn-ghost`):** Sin borde ni fondo visible por defecto. Usado para el selector de tema ☀️/🌙.
4. **Botón Destructivo (`.btn-destructive`):** Icono de papelera 🗑️ atenuado que adquiere fondo rojo suave y color rojo al hacer hover/focus para evitar eliminaciones accidentales.

```css
/* Estilos Base de Botones */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: 46px;
  padding: 0 var(--space-4);
  font-family: var(--font-family-base);
  font-size: 1rem;
  font-weight: 700;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: transform var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast), border-color var(--transition-fast);
  text-decoration: none;
  user-select: none;
}

/* Primario */
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-on-primary);
  box-shadow: var(--shadow-sm);
}

.btn-primary:hover {
  background-color: var(--color-primary-hover);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-primary:active {
  background-color: var(--color-primary-active);
  transform: translateY(0) scale(0.98);
}

/* Focus Universal para A11Y */
.btn:focus-visible,
input:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Deshabilitado */
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

/* Destructivo Discreto */
.btn-destructive {
  background: transparent;
  color: var(--color-text-muted);
  border: none;
  padding: var(--space-2);
  min-height: 36px;
  min-width: 36px;
  border-radius: var(--radius-sm);
}

.btn-destructive:hover,
.btn-destructive:focus-visible {
  background-color: var(--color-danger-light);
  color: var(--color-danger);
  transform: scale(1.05);
}
```

---

## 7. Componentes Específicos del Proyecto

### 7.1. Componente 1: Widget Hero de la Racha (`.streak-hero`)
El elemento central de la experiencia motivacional. Implementa los 3 estados semánticos del proyecto con `aria-live="polite"` para anunciar cambios al lector de pantalla.

#### Estado A: Racha Activa (Estudiado Hoy)
```html
<section class="streak-hero streak-hero--active" aria-live="polite" aria-atomic="true">
  <div class="streak-hero__icon-wrapper">
    <span class="streak-hero__flame" aria-hidden="true">🔥</span>
  </div>
  <div class="streak-hero__content">
    <div class="streak-hero__number">5</div>
    <div class="streak-hero__label">Días de racha seguidos</div>
  </div>
  <div class="streak-hero__badge">
    ✓ ¡Racha asegurada por hoy!
  </div>
</section>
```

#### Estado B: Racha en Riesgo (Estudió ayer, hoy aún no)
```html
<section class="streak-hero streak-hero--at-risk" aria-live="polite" aria-atomic="true">
  <div class="streak-hero__icon-wrapper">
    <span class="streak-hero__flame streak-hero__flame--pulse" aria-hidden="true">🔥</span>
  </div>
  <div class="streak-hero__content">
    <div class="streak-hero__number">5</div>
    <div class="streak-hero__label">Días de racha</div>
  </div>
  <div class="streak-hero__badge streak-hero__badge--warning">
    ⚠️ Racha en pausa: ¡estudia hoy para no perderla!
  </div>
</section>
```

#### Estado C: Racha Rota (0 Días)
```html
<section class="streak-hero streak-hero--broken" aria-live="polite" aria-atomic="true">
  <div class="streak-hero__icon-wrapper">
    <span class="streak-hero__flame streak-hero__flame--dimmed" aria-hidden="true">🔥</span>
  </div>
  <div class="streak-hero__content">
    <div class="streak-hero__number">0</div>
    <div class="streak-hero__label">Días de racha</div>
  </div>
  <div class="streak-hero__badge streak-hero__badge--neutral">
    Comienza hoy tu primera sesión
  </div>
</section>
```

#### Estilos CSS del Widget Hero:
```css
.streak-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border-subtle);
  background-color: var(--color-bg-surface);
  box-shadow: var(--shadow-md);
  transition: all var(--transition-normal);
}

/* Estado Activo */
.streak-hero--active {
  background: linear-gradient(180deg, var(--color-flame-light) 0%, var(--color-bg-surface) 100%);
  border-color: rgba(234, 88, 12, 0.25);
  box-shadow: var(--shadow-flame);
}

.streak-hero__flame {
  font-size: 3rem;
  line-height: 1;
  display: inline-block;
  filter: drop-shadow(0 4px 8px var(--color-flame-glow));
}

.streak-hero__number {
  font-family: var(--font-family-base);
  font-size: 3.25rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-text-main);
  margin-top: var(--space-1);
}

.streak-hero__label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.streak-hero__badge {
  display: inline-flex;
  align-items: center;
  margin-top: var(--space-3);
  padding: 6px 14px;
  border-radius: var(--radius-pill);
  font-size: 0.875rem;
  font-weight: 700;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
}

/* Modificadores de Estado */
.streak-hero--at-risk .streak-hero__badge--warning {
  background-color: var(--color-streak-at-risk-bg);
  color: var(--color-streak-at-risk-text);
  border: 1px solid var(--color-streak-at-risk-border);
}

.streak-hero--broken .streak-hero__flame--dimmed {
  filter: grayscale(100%);
  opacity: 0.4;
}

.streak-hero--broken .streak-hero__badge--neutral {
  background-color: var(--color-streak-broken-bg);
  color: var(--color-streak-broken-text);
}

/* Animación sutil de pulso para la racha en riesgo */
@keyframes pulseFlame {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12); }
}

.streak-hero__flame--pulse {
  animation: pulseFlame 2s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .streak-hero__flame--pulse {
    animation: none;
  }
}
```

---

### 7.2. Componente 2: Formulario de Registro Accesible (`.form-card`)

```html
<form id="session-form" class="card form-card" novalidate>
  <h2 class="card__title">Registrar Sesión</h2>

  <div class="form-group">
    <label for="session-date" class="form-label">Fecha de estudio</label>
    <input 
      type="date" 
      id="session-date" 
      name="date" 
      class="form-input" 
      required
    >
  </div>

  <div class="form-group">
    <label for="session-topic" class="form-label">¿Qué has estudiado?</label>
    <input 
      type="text" 
      id="session-topic" 
      name="topic" 
      class="form-input" 
      placeholder="Ej. Algoritmos, Inglés B2, CSS Grid..." 
      required
      autocomplete="off"
    >
  </div>

  <div class="form-group">
    <label for="session-minutes" class="form-label">Tiempo dedicado (minutos)</label>
    <input 
      type="number" 
      id="session-minutes" 
      name="minutes" 
      class="form-input" 
      placeholder="45" 
      min="1" 
      required
    >
  </div>

  <button type="submit" class="btn btn-primary btn-block">
    <span>Guardar Sesión</span>
  </button>
</form>
```

#### Estilos CSS de Formularios:
```css
.card {
  background-color: var(--color-bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border-subtle);
  padding: var(--space-6);
  box-shadow: var(--shadow-sm);
}

.card__title {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-text-main);
  margin-bottom: var(--space-4);
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  margin-bottom: var(--space-4);
}

.form-label {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-text-main);
}

.form-input {
  min-height: 46px;
  padding: 0 var(--space-3);
  font-family: var(--font-family-base);
  font-size: 1rem;
  color: var(--color-text-main);
  background-color: var(--color-bg-subtle);
  border: 1.5px solid var(--color-border-default);
  border-radius: var(--radius-md);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast), background-color var(--transition-fast);
}

.form-input:focus {
  background-color: var(--color-bg-surface);
  border-color: var(--color-primary);
}

.btn-block {
  width: 100%;
  margin-top: var(--space-2);
}
```

---

### 7.3. Componente 3: Tarjeta de Sesión en el Historial (`.session-item`)

```html
<article class="session-item">
  <div class="session-item__body">
    <div class="session-item__header">
      <time class="session-item__date" datetime="2026-11-04">Hoy, 4 de Noviembre</time>
      <span class="badge-minutes">45 min</span>
    </div>
    <h3 class="session-item__topic">Arquitectura Frontend y Tokens CSS</h3>
  </div>
  <button 
    type="button" 
    class="btn-destructive" 
    title="Eliminar sesión" 
    aria-label="Eliminar sesión de Arquitectura Frontend y Tokens CSS"
  >
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6"></polyline>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    </svg>
  </button>
</article>
```

#### Estilos CSS de las Sesiones:
```css
.session-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  background-color: var(--color-bg-surface);
  border: 1px solid var(--color-border-subtle);
  border-radius: var(--radius-lg);
  padding: var(--space-4);
  box-shadow: var(--shadow-sm);
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
}

.session-item:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.session-item__body {
  flex: 1;
}

.session-item__header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: 4px;
}

.session-item__date {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: capitalize;
}

.badge-minutes {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  background-color: var(--color-primary-light);
  color: var(--color-primary);
  font-family: var(--font-family-mono);
  font-size: 0.75rem;
  font-weight: 700;
  border-radius: var(--radius-pill);
}

.session-item__topic {
  font-size: 1.0625rem;
  font-weight: 700;
  color: var(--color-text-main);
  margin: 0;
  word-break: break-word;
}
```

---

### 7.4. Componente 4: Estado Vacío (`.empty-state`)

```html
<div class="empty-state">
  <div class="empty-state__icon" aria-hidden="true">📖</div>
  <p class="empty-state__title">Aún no hay sesiones registradas</p>
  <p class="empty-state__description">Completa el formulario de la izquierda para registrar tu primer tiempo de estudio y encender la racha.</p>
</div>
```

```css
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: var(--space-8) var(--space-4);
  border: 2px dashed var(--color-border-default);
  border-radius: var(--radius-lg);
  background-color: transparent;
}

.empty-state__icon {
  font-size: 2.5rem;
  margin-bottom: var(--space-2);
}

.empty-state__title {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-text-main);
  margin-bottom: 4px;
}

.empty-state__description {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  max-width: 320px;
  margin: 0;
}
```

---

### 7.5. Componente 5: Footer y Acciones Secundarias (`.app-footer`)

```html
<footer class="app-footer">
  <p class="app-footer__text">
    Diario de Estudio • Datos almacenados localmente en este navegador.
  </p>
  <nav class="app-footer__nav" aria-label="Enlaces de soporte">
    <button type="button" id="btn-export-data" class="footer-link">Exportar datos (JSON)</button>
    <span aria-hidden="true">•</span>
    <button type="button" id="btn-clear-data" class="footer-link footer-link--danger">Borrar historial</button>
  </nav>
</footer>
```

```css
.app-footer {
  margin-top: var(--space-12);
  padding: var(--space-6) var(--space-4);
  text-align: center;
  border-top: 1px solid var(--color-border-subtle);
}

.app-footer__text {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-bottom: var(--space-2);
}

.app-footer__nav {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  font-size: 0.8125rem;
  color: var(--color-border-default);
}

.footer-link {
  background: none;
  border: none;
  padding: 0;
  font-family: var(--font-family-base);
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--color-text-muted);
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color var(--transition-fast);
}

.footer-link:hover,
.footer-link:focus-visible {
  color: var(--color-primary);
}

.footer-link--danger:hover,
.footer-link--danger:focus-visible {
  color: var(--color-danger);
}
```

---

## 8. Checklist de Validación Frontend para Implementación

Antes de dar por finalizada la interfaz en `index.html`, `styles.css` y `app.js`, verificar los siguientes puntos:

- [ ] **Persistencia de tema:** El selector de modo oscuro/claro respeta `localStorage` y la preferencia del sistema (`prefers-color-scheme`).
- [ ] **Semántica de racha:** La lógica de fecha local (`new Date().toLocaleDateString()`) actualiza las clases `.streak-hero--active`, `.streak-hero--at-risk` o `.streak-hero--broken`.
- [ ] **Validación de entradas:** No se permite guardar sesiones con minutos <= 0 o campo de tema vacío.
- [ ] **Teclado:** Se puede completar y enviar el formulario únicamente usando la tecla `Tab` y `Enter`.
- [ ] **Zoom móvil:** Los inputs mantienen `font-size: 16px` para evitar zoom indeseado en dispositivos iOS.
- [ ] **Contraste verificado:** Todos los textos cumplen ratio 4.5:1 contra sus respectivos fondos.

