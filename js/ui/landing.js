// ============================================================
// LANDING PAGE
// ============================================================
import { t } from '../i18n/t.js';

export function renderLanding() {
  document.getElementById('contentArea').className = 'container content-card';
  document.getElementById('contentArea').innerHTML =
    '<div class="landing-hero">' +
    '<img src="assets/powmr-logo.png" alt="' + t('landing.logo_alt','PowMr') + '" style="width:80px;height:80px;border-radius:16px;margin-bottom:20px">' +
    '<h1 class="landing-title">' + t('landing.hero.title','Find the Right Solar Solution for You') + '</h1>' +
    '<p class="landing-subtitle">' + t('landing.hero.subtitle','Whether you\'re a homeowner sizing your first system or a professional sourcing products \u2014 we\'ve got you covered.') + '</p>' +
    '<div class="landing-cards">' +
    '<div class="landing-card" onclick="goW()">' +
    '<div class="landing-card-icon homeowner"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12"/></svg></div>' +
    '<h3>' + t('landing.homeowner.title','For Homeowners') + '</h3>' +
    '<p>' + t('landing.homeowner.desc1','Easy system sizing') + '<br>' + t('landing.homeowner.desc2','No technical knowledge needed') + '</p>' +
    '<button class="btn btn-homeowner btn-lg">' + t('landing.homeowner.btn','Start Sizing \u2192') + '</button>' +
    '</div>' +
    '<div class="landing-card" onclick="goC()">' +
    '<div class="landing-card-icon professional"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg></div>' +
    '<h3>' + t('landing.dealer.title','Become Dealer') + '</h3>' +
    '<p>' + t('landing.dealer.desc1','Full product catalog') + '<br>' + t('landing.dealer.desc2','Technical specs &amp; wiring') + '</p>' +
    '<button class="btn btn-pro btn-lg">' + t('landing.dealer.btn','Browse Products \u2192') + '</button>' +
    '</div>' +
    '</div>' +
    '<div class="landing-footer-text"><p>' + t('landing.footer','DeepFind \u2014 Powered by PowMr Solar') + '</p></div>' +
    '</div>';
}
