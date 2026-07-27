// ============================================================
// i18n Translation Function
// t(key, enFallback[, params]) → translated string
// ============================================================
import { state } from '../state.js';

let dicts = {};

export function loadDict(lang, dict) {
  dicts[lang] = dict;
}

export function t(key, enFallback, params) {
  if (!key) return enFallback || '';
  const lang = state.lang || 'en';
  if (lang === 'en') {
    return params ? applyParams(enFallback || '', params) : (enFallback || '');
  }
  const dict = dicts[lang];
  const text = (dict && dict[key]) ? dict[key] : (enFallback || key);
  return params ? applyParams(text, params) : text;
}

function applyParams(text, params) {
  let result = text;
  Object.keys(params).forEach(k => {
    result = result.replace(new RegExp('\\{' + k + '\\}', 'g'), params[k] != null ? params[k] : '');
  });
  return result;
}

export function getLang() {
  return state.lang || 'en';
}
