// ============================================================
// DeepFind — PowMr Product Selection Tool
// Application Entry Point
// Imports all modules and mounts public API to window for
// inline onclick handlers in the HTML.
// ============================================================

// ── i18n ──
import { loadDict, getLang } from './i18n/t.js';
// ── State ──
import { state, saveCollection as _saveCollection, loadCollection as _loadCollection } from './state.js';

// ── Data ──
import { INVERTER_MODELS, MAX_SINGLE_EU, MAX_SINGLE_US, MAX_PARALLEL_UNITS, CAT_INV_EU, CAT_INV_US } from './data/inverters.js';
import { BATTERY_SOLUTIONS, CAT_BAT, CAT_CELLS } from './data/batteries.js';
import { CAT_CTRL } from './data/controllers.js';
import { CAT_ESS } from './data/ess.js';
import { LOAD_PRESETS, PRESET_OPTIONS, STEP_TITLES, QUICK_APPLIANCES, QUICK_MP_APPLIANCES, VOLTAGE_LABELS, BACKUP_OPTIONS, SYSTEM_TYPES, MULTI_PHASE_VOLTAGES, PHASE_COUNT, COMMON_TIMEZONES } from './data/presets.js';

// ── Logic ──
import * as calc from './logic/calculator.js';
import * as recommendation from './logic/recommendation.js';
import * as loadAnalysis from './logic/load-analysis.js';
import * as volt from './logic/voltage.js';
import * as filters from './logic/filters.js';
import * as manuals from './logic/manuals.js';

// ── Utils ──
import { toast } from './utils/toast.js';
import * as helpers from './utils/helpers.js';

// ── UI ──
import * as landing from './ui/landing.js';
import * as wizard from './ui/wizard.js';
import * as catalog from './ui/catalog.js';
import * as collection from './ui/collection.js';
import { updateColBadge, renderAll } from './ui/collection.js';
import * as contact from './ui/contact.js';
import * as ideaLab from './ui/idea-lab.js';
import { initIdeaBubble } from './ui/idea-lab.js';
import * as videos from './ui/videos.js';

// ═══════════════════════════════════════════
// i18n — Language detection & initialization
// ═══════════════════════════════════════════
function detectLang() {
  const p = new URLSearchParams(window.location.search);
  const paramLang = p.get('lang');
  if (paramLang && (paramLang === 'es' || paramLang === 'en')) return paramLang;
  if (typeof window.__LANG__ === 'string' && window.__LANG__) return window.__LANG__;
  return 'en';
}

async function initI18n() {
  state.lang = detectLang();
  if (state.lang === 'es') {
    try {
      const esDict = (await import('./i18n/es-dict.js')).default;
      loadDict('es', esDict);
    } catch(e) { console.warn('Failed to load ES dictionary:', e); state.lang = 'en'; }
  }
  document.documentElement.lang = state.lang;
  // Update lang switch active state
  const enLink = document.getElementById('langEN');
  const esLink = document.getElementById('langES');
  if (enLink && esLink) {
    if (state.lang === 'es') {
      esLink.classList.add('active');
      enLink.classList.remove('active');
      esLink.href = '?lang=es';
      enLink.href = '?';
    } else {
      enLink.classList.add('active');
      esLink.classList.remove('active');
      enLink.href = '?';
      esLink.href = '?lang=es';
    }
  }
  translateDOM();
}

async function translateDOM() {
  // Translate data-i18n elements
  if (state.lang === 'en') return;
  // Lazy-load t after dict is set
  const { t } = await import('./i18n/t.js');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key, el.placeholder);
    } else if (el.tagName === 'OPTION') {
      el.textContent = t(key, el.textContent);
    } else {
      el.textContent = t(key, el.textContent);
    }
  });
  // Handle data-i18n-attr for attributes other than text
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const attrList = el.getAttribute('data-i18n-attr').split(',');
    attrList.forEach(attr => {
      const key = el.getAttribute('data-i18n');
      if (key) el.setAttribute(attr.trim(), t(key, el.getAttribute(attr.trim()) || ''));
    });
  });
  // Page title
  const titleEl = document.querySelector('title');
  if (titleEl) document.title = t('page.title', titleEl.textContent);
}

// ═══════════════════════════════════════════
// Mount everything to window for inline onclick
// ═══════════════════════════════════════════

// State
window.state = state;
window.saveCollection = _saveCollection;
window.loadCollection = _loadCollection;

// Data (read-only access for debugging)
window.INVERTER_MODELS = INVERTER_MODELS;
window.BATTERY_SOLUTIONS = BATTERY_SOLUTIONS;
window.LOAD_PRESETS = LOAD_PRESETS;
window.PRESET_OPTIONS = PRESET_OPTIONS;
window.STEP_TITLES = STEP_TITLES;
window.QUICK_APPLIANCES = QUICK_APPLIANCES;
window.QUICK_MP_APPLIANCES = QUICK_MP_APPLIANCES;
window.VOLTAGE_LABELS = VOLTAGE_LABELS;
window.BACKUP_OPTIONS = BACKUP_OPTIONS;
window.MULTI_PHASE_VOLTAGES = MULTI_PHASE_VOLTAGES;
window.PHASE_COUNT = PHASE_COUNT;
window.COMMON_TIMEZONES = COMMON_TIMEZONES;

// Logic — mount all exports
Object.assign(window, calc);
Object.assign(window, recommendation);
Object.assign(window, loadAnalysis);
Object.assign(window, volt);
Object.assign(window, filters);
Object.assign(window, manuals);

// Utils
window.toast = toast;
Object.assign(window, helpers);

// UI — mount all exports
Object.assign(window, landing);
Object.assign(window, wizard);
Object.assign(window, catalog);
Object.assign(window, collection);
Object.assign(window, contact);
Object.assign(window, ideaLab);
Object.assign(window, videos);

// Expose t and getLang
import('./i18n/t.js').then(m => {
  window.t = m.t;
  window.getLang = m.getLang;
});

// ═══════════════════════════════════════════
// Initialization
// ═══════════════════════════════════════════
initI18n().then(() => {
  _loadCollection();
  updateColBadge();
  renderAll();
  initIdeaBubble();
});
