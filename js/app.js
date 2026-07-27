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

const SUPPORTED_LANGS = {
  en: { label: 'English', href: '?' },
  es: { label: 'Español', href: '?lang=es' },
  uk: { label: 'Українська', href: '?lang=uk' },
};

function detectLang() {
  const p = new URLSearchParams(window.location.search);
  const paramLang = p.get('lang');
  if (paramLang && SUPPORTED_LANGS[paramLang]) return paramLang;
  if (typeof window.__LANG__ === 'string' && SUPPORTED_LANGS[window.__LANG__]) return window.__LANG__;
  return 'en';
}

async function initI18n() {
  state.lang = detectLang();
  // Load dictionary for non-English languages
  if (state.lang !== 'en') {
    try {
      const dictModule = await import(`./i18n/${state.lang}-dict.js`);
      loadDict(state.lang, dictModule.default);
    } catch(e) { console.warn(`Failed to load ${state.lang} dictionary:`, e); state.lang = 'en'; }
  }
  document.documentElement.lang = state.lang;
  // Update lang switch UI
  const langLabel = document.getElementById('langLabel');
  const langOptions = document.querySelectorAll('.lang-option');
  if (langLabel) {
    langLabel.textContent = SUPPORTED_LANGS[state.lang].label;
  }
  langOptions.forEach(opt => {
    const lang = opt.getAttribute('data-lang');
    opt.classList.toggle('lang-active', lang === state.lang);
  });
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
// ── Language dropdown ──
window.toggleLangMenu = function() {
  const menu = document.getElementById('langMenu');
  const btn = document.getElementById('langBtn');
  if (!menu) return;
  const isOpen = menu.classList.contains('show');
  menu.classList.toggle('show', !isOpen);
  btn.classList.toggle('open', !isOpen);
};
// Close dropdown on outside click
document.addEventListener('click', function(e) {
  const wrap = document.querySelector('.lang-switch');
  if (wrap && !wrap.contains(e.target)) {
    const menu = document.getElementById('langMenu');
    const btn = document.getElementById('langBtn');
    if (menu) menu.classList.remove('show');
    if (btn) btn.classList.remove('open');
  }
});

// ── i18n-aware form validation ──
// Override browser-native validation messages (which depend on browser language,
// not the page language) with our translated messages.
document.addEventListener('invalid', function(e) {
  const target = e.target;
  if (target.validity.valueMissing) {
    target.setCustomValidity(window.t ? window.t('validation.required', 'Please fill out this field') : 'Please fill out this field');
  } else if (target.validity.typeMismatch && target.type === 'email') {
    target.setCustomValidity(window.t ? window.t('validation.email', 'Please enter a valid email address') : 'Please enter a valid email address');
  }
}, true);
// Clear custom validity on input so the user can correct and re-submit
document.addEventListener('input', function(e) {
  e.target.setCustomValidity('');
}, true);

initI18n().then(() => {
  _loadCollection();
  updateColBadge();
  renderAll();
  initIdeaBubble();
});
