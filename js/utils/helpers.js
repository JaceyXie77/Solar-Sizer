import { CAT_INV_EU, CAT_INV_US } from '../data/inverters.js';
import { CAT_BAT, CAT_CELLS } from '../data/batteries.js';
import { CAT_CTRL } from '../data/controllers.js';
import { CAT_ESS } from '../data/ess.js';
import { MANUAL_TREE, folderUrl, getManualUrl } from '../logic/manuals.js';
import { t } from '../i18n/t.js';

export function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function lowCTA() {
  return '<div class="no-match-cta"><div class="nmc-inner"><div class="nmc-icon">\uD83D\uDD0D</div><div class="nmc-text"><p class="nmc-title">' + t('helpers.low_cta.title','Limited results? Let us help.') + '</p><p class="nmc-desc">' + t('helpers.low_cta.desc','Our team can source custom specifications, bulk orders, or products not listed in our catalog.') + '</p></div><button class="btn btn-primary btn-lg" onclick="openContact(\'\')">' + t('helpers.low_cta.btn','Contact Us for Custom Solutions \u2192') + '</button></div></div>';
}

export function findProduct(cat, model) {
  if (cat === 'inverters') {
    for (const a of [CAT_INV_EU, CAT_INV_US]) { const f = a.find(p => p.m === model); if (f) return f; }
  } else if (cat === 'controllers') {
    const f = CAT_CTRL.find(p => p.m === model); if (f) return f;
  } else if (cat === 'ess') {
    const f = CAT_ESS.find(p => p.m === model); if (f) return f;
  } else if (cat === 'cells') {
    const f = CAT_CELLS.find(p => p.m === model); if (f) return f;
  } else if (cat === 'high-voltage') {
    const f = CAT_BAT.find(p => p.ct === 'hv' && p.m === model); if (f) return f;
  } else if (cat === 'e-mobility') {
    const f = CAT_BAT.find(p => p.ct === 'emob' && p.m === model); if (f) return f;
  } else {
    const f = CAT_BAT.find(p => p.m === model); if (f) return f;
  }
  return null;
}

export function findProductAny(model) {
  for (const a of [CAT_INV_EU, CAT_INV_US, CAT_CTRL, CAT_BAT, CAT_ESS, CAT_CELLS]) {
    var f = a.find(function(x) { return x.m === model; });
    if (f) return f;
  }
  return null;
}

export function findProductCat(model) {
  if (CAT_INV_EU.find(function(x) { return x.m === model; }) || CAT_INV_US.find(function(x) { return x.m === model; })) return 'inverters';
  if (CAT_CTRL.find(function(x) { return x.m === model; })) return 'controllers';
  var bat = CAT_BAT.find(function(x) { return x.m === model; });
  if (bat) {
    if (bat.ct === 'hv') return 'high-voltage';
    if (bat.ct === 'emob') return 'e-mobility';
    return 'lithium';
  }
  if (CAT_ESS.find(function(x) { return x.m === model; })) return 'ess';
  if (CAT_CELLS.find(function(x) { return x.m === model; })) return 'cells';
  return null;
}

export function getUrlByModel(model) {
  for (const arr of [CAT_INV_EU, CAT_INV_US, CAT_CTRL, CAT_BAT, CAT_ESS, CAT_CELLS]) {
    const found = arr.find(p => p.m === model);
    if (found && found.url) return found.url;
  }
  return '';
}

export function getCollectionSummary(cat, p) {
  if (!p) return '';
  if (cat === 'inverters') return p.pkw + ' / ' + tSV(p.sv) + ' (' + (p.st || '').toUpperCase() + ')';
  if (cat === 'controllers') return p.c + 'A / ' + tSV(p.sv) + ' / ' + tCtrlType(p.ty);
  if (cat === 'batteries' || cat === 'lithium') return p.ah + 'Ah / ' + tSV(p.sv) + ' / ' + tFF(p.ff);
  if (cat === 'ess') return p.pkw + ' / ' + p.bc + ' (' + (p.st || '').toUpperCase() + ')';
  if (cat === 'cells') return p.ah + 'Ah / ' + p.wh + ' (' + p.sv + ')';
  if (cat === 'high-voltage') return p.ah + 'Ah / ' + p.wh + ' (' + tSV(p.sv) + ')';
  if (cat === 'e-mobility') return p.ah + 'Ah / ' + p.wh + ' (' + tSV(p.sv) + ')';
  return '';
}

// ──── Spec value translation helpers ────

// Translate inverter/ESS type
export function tInvType(raw) {
  if (!raw) return '';
  var map = {
    'All-in-one': 'inv_type.all_in_one',
    'Batteryless': 'inv_type.batteryless',
    'Power inverter': 'inv_type.power_inverter',
    'Split-phase, Low-frequency': 'inv_type.split_low_freq',
    'All-in-one, Split': 'inv_type.all_in_one_split',
    'Split-phase': 'ess_type.split_phase',
    'Single phase': 'ess_type.single_phase',
  };
  return t(map[raw] || '', raw);
}

// Translate battery form factor
export function tFF(raw) {
  if (!raw) return '';
  var map = {
    'Lead-Acid Replacement': 'ff.lead_acid',
    'Wall-Mounted': 'ff.wall_mounted',
    'Stackable': 'ff.stackable',
    'Floor-Standing': 'ff.floor_standing',
    'LiFePO4 Prismatic Cells': 'ff.prismatic_cells',
    'HV Cabinet': 'ff.hv_cabinet',
    'HV Rack-Mounted': 'ff.hv_rack',
    'E-Mobility Batteries': 'ff.e_mobility',
  };
  return t(map[raw] || '', raw);
}

// Translate controller type (handles comma-separated "Boost, MPPT")
export function tCtrlType(raw) {
  if (!raw) return '';
  var map = {
    'MPPT': 'ctrl_type.mppt',
    'PWM': 'ctrl_type.pwm',
    'Boost, MPPT': 'ctrl_type.boost_mppt',
  };
  if (map[raw]) return t(map[raw], raw);
  // Fallback: try each comma-separated part
  return raw.split(',').map(function(tt) {
    var tp = tt.trim();
    return t(map[tp] || '', tp);
  }).join(', ');
}

// Translate Yes/No values
export function tYesNo(val) {
  if (val === true || val === 'Yes') return t('common.yes', 'Yes');
  if (val === false || val === 'No') return t('common.no', 'No');
  return String(val);
}

// Translate parallel capability for all product categories.
// Handles: number (pa:6), string number from comparison table ("6"),
// controller "Yes (≤N)" string, and legacy boolean true.
export function tParallel(cat, val) {
  if (cat === 'inverters') {
    // Number from product data (pa:6 in CAT_INV_*)
    if (typeof val === 'number') return t('common.yes_up_to', 'Yes (up to {n})', {n: val});
    // String number from comparison table (String(6) → "6")
    if (typeof val === 'string' && /^\d+$/.test(val.trim())) return t('common.yes_up_to', 'Yes (up to {n})', {n: parseInt(val)});
    // Legacy boolean fallback
    if (val === true) return t('common.yes_up_to', 'Yes (up to {n})', {n: 6});
    return t('common.no', 'No');
  }
  // Controllers: "No" / "Yes" / "Yes (≤N)" pattern
  if (typeof val === 'string') {
    var m = val.match(/^Yes\s*\(\s*\u2264\s*(\d+)\s*\)$/);
    if (m) return t('common.yes_up_to', 'Yes (up to {n})', {n: parseInt(m[1])});
  }
  return tYesNo(val);
}

// Translate IP rating
export function tIP(raw) {
  if (!raw) return '';
  var map = {
    'IP20 (Indoor Use)': 'ip.ip20_indoor',
    'IP65 (Outdoor Use)': 'ip.ip65_outdoor',
  };
  return t(map[raw] || '', raw);
}

// Translate BMS value
export function tBMS(raw) {
  if (raw === 'No') return t('common.no', 'No');
  return raw || '';
}

// Translate system voltage (handles "No battery")
export function tSV(raw) {
  if (raw === 'No battery') return t('spec.no_battery', 'No battery');
  return raw || '';
}

// Generic spec value translator for comparison table
export function tSpecVal(cat, key, raw) {
  if (raw === undefined || raw === null || raw === '') return '\u2014';
  var val = String(raw);
  if (key === 't') {
    if (cat === 'inverters' || cat === 'ess') return tInvType(raw);
    return val;
  }
  if (key === 'ff') return tFF(raw);
  if (key === 'ty') return tCtrlType(raw);
  if (key === 'pa') return tParallel(cat, raw);
  if (key === 'rd') return tYesNo(raw);
  if (key === 'bms') return tBMS(raw);
  if (key === 'ip') return tIP(raw);
  if (key === 'sv' && val === 'No battery') return t('spec.no_battery', 'No battery');
  return val;
}

export function extractNum(str) {
  str = String(str);
  let main = str.indexOf('(') >= 0 ? str.substring(0, str.indexOf('(')).trim() : str;
  if (main.indexOf('/') >= 0) main = main.substring(0, main.indexOf('/')).trim();
  return parseFloat(main.replace(/[^0-9.]/g, '')) || 0;
}

export function openManual(model) {
  var p = findProductAny(model);
  var cat = p ? findProductCat(model) : null;
  var url = p && cat ? getManualUrl(cat, p) : folderUrl(MANUAL_TREE._id);
  window.open(url, '_blank');
}
