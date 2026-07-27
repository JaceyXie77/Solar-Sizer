// ============================================================
// PRODUCT VIDEOS — PowMr Solar YouTube channel mapping
// Source: https://www.youtube.com/@PowmrSolar
// Only clearly matched catalog models are included.
// ============================================================

export const PRODUCT_VIDEOS = {
  'POW-SunSmart 8KP': [
    { id: 'ofKsumgRa88', title: 'POW-SunSmart 8KP Split-Phase Parallel Setup — Multi-Inverter Installation Guide' },
    { id: 'pHCMbmU2CFs', title: 'POW-SunSmart 8KP Display & Settings Guide — Complete Touchscreen Walkthrough' },
    { id: '1X_4j7n1B3g', title: 'POW-SunSmart 8KP Beginner Wiring Guide — Step-by-Step Installation' },
  ],
  'POW-ECO-6KW': [
    { id: 'Viz-nNE516Q', title: 'POW-ECO-6KW Display Guide: How to Navigate Settings & Menus' },
    { id: '5HM-4F9u098', title: 'How to Wire the POW-ECO-6KW Inverter Correctly' },
  ],
  'PVS-6KW-ECO': [
    { id: 'RlFwYEdsSSg', title: 'Batteryless Solar Power: How the PVS Series Inverter Works' },
    { id: 'ecysT083Q5g', title: 'POW-PVS-6KW Inverter Setup Tutorial – Easy Step-by-Step Instructions' },
  ],
  'POW-PVS-10KW': [
    { id: 'RlFwYEdsSSg', title: 'Batteryless Solar Power: How the PVS Series Inverter Works' },
  ],
  'POW-LTW-15A': [
    { id: '7i10N1qpgBw', title: 'Streamlined Setup: Wiring and Configuration Guide for the POW-LTW-15A Controller' },
  ],
  'POW-LIO48100-3.5U': [
    { id: 'oytcjieM4qY', title: 'How to Install and Configure POW-LIO48100-3.5U Battery System' },
  ],
  'POW-LIO48100-16S': [
    { id: 'ZpAhfSFrF_Y', title: 'POW-LIO48100-16S & POW-LIO48200-16S: LCD Screen Interface Operation Guide' },
  ],
  'POW-ESS12.5KW-SP': [
    { id: 'rkqUPwU_T_4', title: 'How to Set Up the POW-ESS12KW-SP All In One Solar System (Full Configuration Guide)' },
    { id: '6HsaqBrXUzk', title: 'POW-ESS12KW-SP System Installation Guide | Full Wiring Explained' },
  ],
  'POW-48140A': [
    { id: 'JP_3_piI6jE', title: 'How to Setup the POW-48140A Solar Charge Controller – Step-by-Step Guide' },
  ],
  'POW-M100-PRO': [
    { id: 'F9HbO7_3lpA', title: 'How to Setup the PowMr MPPT Solar Charge Controller - POW-M100-PRO' },
  ],
  'POW-M60-ULTRA': [
    { id: 'XemjKYsQEgA', title: 'How to Setup the POW-M60-ULTRA Solar Charge Controller?' },
    { id: 'fhZCl78xzP4', title: 'POW-M60-ULTRA Solar Charge Controller Parallel Installation Guide' },
  ],
  'POW-M80-PRO': [
    { id: 'FJ0K8L3WTnY', title: 'How to Wire the New POW-M80-PRO MPPT Solar Controller' },
    { id: '6kinLceHXDU', title: 'How to Parallel POW-M80-PRO Controllers for Maximum Power!' },
  ],
  'POW-M35-PRO': [
    { id: 'Cc-fMZclKy8', title: 'How to Setup the Battery for the POW-M35-PRO?' },
  ],
  'HHJ60-PRO': [
    { id: 'brdpBW7Tpng', title: 'HHJ60-PRO: Installation, Wiring, and Configuration Guide!' },
    { id: 'CzJwQylFlk4', title: 'How to Parallel HHJ60-PRO Controllers for Maximum Power!' },
  ],
  'POW-RV1225A': [
    { id: '84C_frV42n8', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
  ],
  'POW-RV1235A': [
    { id: '84C_frV42n8', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
  ],
  'POW-RV1245A': [
    { id: '84C_frV42n8', title: 'POW-RV Series Controller User Guide | Quick Configuration Tutorial' },
    { id: 'DvmEwdT0cwo', title: 'POW-RV Series Solar Controller Battery Settings Guide' },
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
