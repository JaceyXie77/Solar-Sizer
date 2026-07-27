// ============================================================
// PRODUCT VIDEOS — PowMr Solar YouTube channel mapping
// Source: https://www.youtube.com/@PowmrSolar
// Only clearly matched catalog models are included.
// i18nKey maps to translation dictionaries (es-dict.js, uk-dict.js)
// ============================================================

export const PRODUCT_VIDEOS = {
  'POW-SunSmart 8KP': [
    { id: 'ofKsumgRa88', i18nKey: 'video.sunmart_8kp_parallel', title: 'POW-SunSmart 8KP Split-Phase Parallel Setup — Multi-Inverter Installation Guide' },
    { id: 'pHCMbmU2CFs', i18nKey: 'video.sunmart_8kp_display', title: 'POW-SunSmart 8KP Display & Settings Guide — Complete Touchscreen Walkthrough' },
    { id: '1X_4j7n1B3g', i18nKey: 'video.sunmart_8kp_wiring', title: 'POW-SunSmart 8KP Beginner Wiring Guide — Step-by-Step Installation' },
  ],
  'POW-ECO-6KW': [
    { id: 'Viz-nNE516Q', i18nKey: 'video.eco_6kw_display', title: 'POW-ECO-6KW Display Guide: How to Navigate Settings & Menus' },
    { id: '5HM-4F9u098', i18nKey: 'video.eco_6kw_wire', title: 'How to Wire the POW-ECO-6KW Inverter Correctly' },
  ],
  'PVS-6KW-ECO': [
    { id: 'RlFwYEdsSSg', i18nKey: 'video.pvs_6kw_batteryless', title: 'Batteryless Solar Power: How the PVS Series Inverter Works' },
    { id: 'ecysT083Q5g', i18nKey: 'video.pvs_6kw_setup', title: 'POW-PVS-6KW Inverter Setup Tutorial – Easy Step-by-Step Instructions' },
  ],
  'POW-PVS-10KW': [
    { id: 'RlFwYEdsSSg', i18nKey: 'video.pvs_6kw_batteryless', title: 'Batteryless Solar Power: How the PVS Series Inverter Works' },
  ],
  'POW-LTW-15A': [
    { id: '7i10N1qpgBw', i18nKey: 'video.ltw_15a_setup', title: 'Streamlined Setup: Wiring and Configuration Guide for the POW-LTW-15A Controller' },
  ],
  'POW-LIO48100-3.5U': [
    { id: 'oytcjieM4qY', i18nKey: 'video.lio48100_3u_install', title: 'How to Install and Configure POW-LIO48100-3.5U Battery System' },
  ],
  'POW-LIO48100-16S': [
    { id: 'ZpAhfSFrF_Y', i18nKey: 'video.lio48100_lcd', title: 'POW-LIO48100-16S & POW-LIO48200-16S: LCD Screen Interface Operation Guide' },
  ],
  'POW-ESS12.5KW-SP': [
    { id: 'rkqUPwU_T_4', i18nKey: 'video.ess12kw_setup', title: 'How to Set Up the POW-ESS12KW-SP All In One Solar System (Full Configuration Guide)' },
    { id: '6HsaqBrXUzk', i18nKey: 'video.ess12kw_install', title: 'POW-ESS12KW-SP System Installation Guide | Full Wiring Explained' },
  ],
  'POW-48140A': [
    { id: 'JP_3_piI6jE', i18nKey: 'video.48140a_setup', title: 'How to Setup the POW-48140A Solar Charge Controller – Step-by-Step Guide' },
  ],
  'POW-M100-PRO': [
    { id: 'F9HbO7_3lpA', i18nKey: 'video.m100pro_setup', title: 'How to Setup the PowMr MPPT Solar Charge Controller - POW-M100-PRO' },
  ],
  'POW-M60-ULTRA': [
    { id: 'XemjKYsQEgA', i18nKey: 'video.m60ultra_setup', title: 'How to Setup the POW-M60-ULTRA Solar Charge Controller?' },
    { id: 'fhZCl78xzP4', i18nKey: 'video.m60ultra_parallel', title: 'POW-M60-ULTRA Solar Charge Controller Parallel Installation Guide' },
  ],
  'POW-M80-PRO': [
    { id: 'FJ0K8L3WTnY', i18nKey: 'video.m80pro_wire', title: 'How to Wire the New POW-M80-PRO MPPT Solar Controller' },
    { id: '6kinLceHXDU', i18nKey: 'video.m80pro_parallel', title: 'How to Parallel POW-M80-PRO Controllers for Maximum Power!' },
  ],
  'POW-M35-PRO': [
    { id: 'Cc-fMZclKy8', i18nKey: 'video.m35pro_battery', title: 'How to Setup the Battery for the POW-M35-PRO?' },
  ],
  'HHJ60-PRO': [
    { id: 'brdpBW7Tpng', i18nKey: 'video.hhj60_install', title: 'HHJ60-PRO: Installation, Wiring, and Configuration Guide!' },
    { id: 'CzJwQylFlk4', i18nKey: 'video.hhj60_parallel', title: 'How to Parallel HHJ60-PRO Controllers for Maximum Power!' },
  ],
  'POW-RV1225A': [
    { id: '84C_frV42n8', i18nKey: 'video.rv_user_guide', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', i18nKey: 'video.rv_battery_settings', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
  ],
  'POW-RV1235A': [
    { id: '84C_frV42n8', i18nKey: 'video.rv_user_guide', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', i18nKey: 'video.rv_battery_settings', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
  ],
  'POW-RV1245A': [
    { id: '84C_frV42n8', i18nKey: 'video.rv_user_guide', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', i18nKey: 'video.rv_battery_settings', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
  ],
};

export function youtubeWatchUrl(id) {
  return 'https://www.youtube.com/watch?v=' + id;
}

export function youtubeThumbUrl(id) {
  return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
}

export function getProductVideos(model) {
  return PRODUCT_VIDEOS[model] || [];
}

export function hasProductVideos(model) {
  return getProductVideos(model).length > 0;
}
