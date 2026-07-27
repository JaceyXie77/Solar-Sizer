/** DeepFind — PowMr Product Selection Tool */
// PRODUCT CATALOG PAGE (B-end)
// ============================================================

import { state } from '../state.js';
import { esc, lowCTA } from '../utils/helpers.js';
import { getFiltered, getAvailCounts, applySingleFilter, optEl } from '../logic/filters.js';
import { getManualUrl, folderUrl, MANUAL_TREE } from '../logic/manuals.js';
import { videoActionBtn } from './videos.js';
import { CAT_INV_EU, CAT_INV_US } from '../data/inverters.js';
import { CAT_BAT, CAT_CELLS } from '../data/batteries.js';
import { CAT_CTRL } from '../data/controllers.js';
import { CAT_ESS } from '../data/ess.js';
import { t } from '../i18n/t.js';

export function renderCat(){
  const area=document.getElementById('contentArea');area.className='container-wide';
  area.innerHTML='<a class="back-link" onclick="window.goL()">' + t('catalog.back_home','\u2190 Back to Home') + '</a>'+renderCTabs()+renderCFilters()+'<div id="catalog-products">'+renderCProds()+'</div>'+renderCCBar();
  updateCCnt();
}
export function renderCTabs(){
  const tabs=[{id:'inverters',label:t('catalog.tab.inverters','Inverters')},{id:'lithium',label:t('catalog.tab.lithium','Lithium Batteries')},{id:'ess',label:t('catalog.tab.ess','Energy Storage System (ESS)')},{id:'controllers',label:t('catalog.tab.controllers','Controllers')}];
  return `<div class="catalog-tabs">${tabs.map(t=>`<button class="catalog-tab ${state.catalogTab===t.id?'active':''}" onclick="setCTab('${t.id}')">${t.label}</button>`).join('')}</div>`;
}
export function setCTab(t){try{state.catalogTab=t;renderCat();var at=document.querySelector('.catalog-tab.active');if(at)at.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'})}catch(e){console.error('setCTab error:',e);alert(t('catalog.error_switch_tab','Error switching tab:')+' '+e.message)}}

export function renderCFilters(){
  const tab=state.catalogTab,f=state.catalogFilters[tab];
  const srchHTML=`<div class="catalog-search-row"><div class="search-wrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="text" placeholder="${t('catalog.search_placeholder','Search by model...')}" value="${f.search||''}" oninput="setCF('search',this.value)" id="catalogSearchInput">${f.search?`<button class="search-clear" onclick="clearSearch()" title="${t('catalog.clear_search','Clear search')}">&times;</button>`:''}</div><select class="sort-select" onchange="setCF('sort',this.value)"><option value="" ${f.sort===''?'selected':''}>${t('catalog.sort_default','Sort: Default')}</option>${tab==='inverters'?`<option value="power-asc" ${f.sort==='power-asc'?'selected':''}>${t('catalog.sort_power_asc','Power ↑')}</option><option value="power-desc" ${f.sort==='power-desc'?'selected':''}>${t('catalog.sort_power_desc','Power ↓')}</option>`:tab==='lithium'?`<option value="ah-asc" ${f.sort==='ah-asc'?'selected':''}>${t('catalog.sort_capacity_asc','Capacity ↑')}</option><option value="ah-desc" ${f.sort==='ah-desc'?'selected':''}>${t('catalog.sort_capacity_desc','Capacity ↓')}</option>`:tab==='ess'?`<option value="kwh-asc" ${f.sort==='kwh-asc'?'selected':''}>${t('catalog.sort_energy_asc','Energy ↑')}</option><option value="kwh-desc" ${f.sort==='kwh-desc'?'selected':''}>${t('catalog.sort_energy_desc','Energy ↓')}</option>`:`<option value="current-asc" ${f.sort==='current-asc'?'selected':''}>${t('catalog.sort_current_asc','Current ↑')}</option><option value="current-desc" ${f.sort==='current-desc'?'selected':''}>${t('catalog.sort_current_desc','Current ↓')}</option>`}</select><button class="filter-reset-btn" onclick="resetFilters()" title="${t('catalog.reset_filters','↻ Reset')}">↻ ${t('catalog.reset_filters','Reset')}</button></div>`;

  if(tab==='inverters'){
    const standardHTML=`<div class="filter-group"><label>${t('catalog.filter.standard_label','Standard')}</label><select onchange="setCF('standard',this.value)"><option value="" ${f.standard===''?'selected':''}>${t('catalog.filter.all_standards','All Standards')}</option><option value="eu" ${f.standard==='eu'?'selected':''}>${t('catalog.filter.eu','EU (230V)')}</option><option value="us" ${f.standard==='us'?'selected':''}>${t('catalog.filter.us','US (110/120V)')}</option></select></div>`;
    let secondaryHTML='';
    if(f.standard==='us'){
      const tC=getAvailCounts('inverters','type');
      secondaryHTML=`<div class="filter-group"><label>${t('catalog.filter.type_label','Type')}</label><select onchange="setCF('type',this.value)">${optEl('',t('catalog.filter.all_types','All Types'),tC.counts,f.type)}${optEl('split-phase',t('catalog.filter.split_phase','Split-phase'),tC.counts,f.type)}${optEl('low-freq',t('catalog.filter.low_freq','Low-frequency'),tC.counts,f.type)}${optEl('power-inv',t('catalog.filter.power_inv','Power inverter'),tC.counts,f.type)}</select></div>`;
    }else if(f.standard==='eu'){
      const tC=getAvailCounts('inverters','type');
      secondaryHTML=`<div class="filter-group"><label>${t('catalog.filter.type_label','Type')}</label><select onchange="setCF('type',this.value)">${optEl('',t('catalog.filter.all_types','All Types'),tC.counts,f.type)}${optEl('power-inv',t('catalog.filter.power_inv','Power inverter'),tC.counts,f.type)}${optEl('ip21-all-in-one',t('catalog.filter.ip21_allinone','IP21 All-in-one'),tC.counts,f.type)}${optEl('ip65-all-in-one',t('catalog.filter.ip65_allinone','IP65 All-in-one'),tC.counts,f.type)}${optEl('batteryless',t('catalog.filter.batteryless','Batteryless'),tC.counts,f.type)}</select></div>`;
    }
    return srchHTML+`<div class="catalog-filters">${standardHTML}${secondaryHTML}<div class="filter-count"><span id="ccnt">\u2014</span> ${t('catalog.suffix.inverters','inverters')}</div></div>`;
  }
  if(tab==='controllers'){
    const tyC=getAvailCounts('controllers','type');
    return srchHTML+`<div class="catalog-filters"><div class="filter-group"><label>${t('catalog.filter.type_label','Type')}</label><select onchange="setCF('type',this.value)">${optEl('',t('catalog.filter.all_types','All Types'),tyC.counts,f.type)}${optEl('mppt',t('filters.label.mppt','MPPT'),tyC.counts,f.type)}${optEl('pwm',t('filters.label.pwm','PWM'),tyC.counts,f.type)}</select></div><div class="filter-count"><span id="ccnt">\u2014</span> ${t('catalog.suffix.controllers','controllers')}</div></div>`;
  }
  if(tab==='lithium'){
    const svC=getAvailCounts('lithium','voltage');const catC=getAvailCounts('lithium','category');
    return srchHTML+`<div class="catalog-filters"><div class="filter-group"><label>${t('catalog.filter.voltage_label','Voltage')}</label><select onchange="setCF('voltage',this.value)">${optEl('',t('catalog.filter.all_voltages','All Voltages'),svC.counts,f.voltage)}${optEl('12V',t('catalog.filter.12v','12.8V'),svC.counts,f.voltage)}${optEl('25V',t('catalog.filter.25v','25.6V'),svC.counts,f.voltage)}${optEl('48V',t('catalog.filter.48v','51.2V'),svC.counts,f.voltage)}</select></div><div class="filter-group"><label>${t('catalog.filter.category_label','Battery Category')}</label><select onchange="setCF('category',this.value)">${optEl('',t('catalog.filter.all_categories','All Categories'),catC.counts,f.category)}${optEl('lead-acid',t('catalog.filter.lead_acid','Lead-Acid Replacement'),catC.counts,f.category)}${optEl('residential',t('catalog.filter.residential','Residential Energy Storage'),catC.counts,f.category)}${optEl('cells',t('catalog.filter.cells','LiFePO4 Prismatic Cells'),catC.counts,f.category)}</select></div><div class="filter-count"><span id="ccnt">\u2014</span> ${t('catalog.suffix.batteries','batteries')}</div></div>`;
  }
  if(tab==='ess'){
    return srchHTML+`<div class="catalog-filters"><div class="filter-group"><label>${t('catalog.filter.standard_label','Standard')}</label><select onchange="setCF('standard',this.value)"><option value="" ${f.standard===''?'selected':''}>${t('catalog.filter.all_standards','All Standards')}</option><option value="eu" ${f.standard==='eu'?'selected':''}>${t('catalog.filter.eu','EU (230V)')}</option><option value="us" ${f.standard==='us'?'selected':''}>${t('catalog.filter.us','US (110/120V)')}</option></select></div><div class="filter-count"><span id="ccnt">\u2014</span> ${t('catalog.suffix.ess','ESS systems')}</div></div>`;
  }

  return '';
}
export function setCF(k,v){try{const tab=state.catalogTab,flt=state.catalogFilters[tab];if(k==='standard'){flt.type='';flt.ip='';}flt[k]=v;if(k==='search'){renderProductsOnly();const sw=document.querySelector('.search-wrap');if(sw){let btn=sw.querySelector('.search-clear');if(v&&!btn){btn=document.createElement('button');btn.className='search-clear';btn.title=t('catalog.clear_search','Clear search');btn.innerHTML='&times;';btn.onclick=clearSearch;sw.appendChild(btn)}else if(!v&&btn){btn.remove()}}return}if(k==='sort'){renderProductsOnly();return}renderCat()}catch(e){console.error('setCF error:',e)}}
export function clearSearch(){const f=state.catalogFilters[state.catalogTab];f.search='';renderCat();}
export function resetFilters(){
  const tab=state.catalogTab;
  if(tab==='inverters') state.catalogFilters[tab]={standard:'',type:'',ip:'',search:'',sort:''};
  else if(tab==='lithium') state.catalogFilters[tab]={voltage:'',category:'',search:'',sort:''};
  else if(tab==='controllers') state.catalogFilters[tab]={type:'',search:'',sort:''};
  else if(tab==='ess') state.catalogFilters[tab]={standard:'',search:'',sort:''};
  else state.catalogFilters[tab]={search:'',sort:''};
  renderCat();
}
export function renderProductsOnly(){const el=document.getElementById('catalog-products');if(el)el.innerHTML=renderCProds();updateCCnt();}

export function getGuidance(tab){
  const f=state.catalogFilters[tab];
  const tips=[];
  if(tab==='inverters'){
    // Standard-specific filters prevent invalid EU/US combinations.
  }
  if(tab==='lithium'){
    if(f.category==='high-voltage'&&f.voltage==='12V')tips.push(t('catalog.guidance.lithium_12v','12.8V options are Lead-Acid Replacement only.'));
  }
  if(tab==='controllers'){
    // Controllers simplified to Type only
  }
  if(tab==='ess'){
    // ESS filters simplified to Standard only
  }
  if(!tips.length&&f.search)tips.push(t('catalog.guidance.search_none','No products with "{query}" in model name. Try a different search term.',{query:f.search}));
  if(!tips.length)tips.push(t('catalog.guidance.no_match','No products match the current filter combination. Try broadening one or more filters.'));
  return tips.map(tp=>'<p>\u2022 '+tp+'</p>').join('');
}

export function hasActiveFilter(tab){
  const f=state.catalogFilters[tab];
  for(const [k,v] of Object.entries(f)){if(k==='sort')continue;if(v)return true}
  return false;
}

export function renderCProds(){
  const products=getFiltered(),tab=state.catalogTab;
  if(!products.length)return `<div class="empty-state"><p class="text-slate-500 font-semibold mb-2">${t('catalog.empty_title','No products match your filters')}</p><div class="guidance-hint info" style="text-align:left;max-width:560px;margin:0 auto">${getGuidance(tab)}</div><div class="no-match-cta"><div class="nmc-inner"><div class="nmc-icon">\ud83d\udd0d</div><div class="nmc-text"><p class="nmc-title">${t('catalog.empty_cta_title',"Can't find what you're looking for?")}</p><p class="nmc-desc">${t('catalog.empty_cta_desc','Our team can help with custom specifications, bulk orders, or products not listed in our catalog.')}</p></div><button class="btn btn-primary btn-lg" onclick="window.openContact('')">${t('catalog.empty_cta_btn','Contact Us for Custom Solutions →')}</button></div></div></div>`;
  if(tab==='inverters'){
    return `<div class="catalog-grid">${products.map(p=>`<div class="product-card"><div class="pc-accent"></div><div class="pc-header"><span class="pc-model">${p.m}</span><div class="pc-badges"><span class="badge ${p.st==='eu'?'badge-blue':'badge-orange'}">${p.st.toUpperCase()}</span>${p.pa!=='No'?'<span class="badge badge-green">'+t('catalog.badge.parallel','Parallel')+'</span>':''}${p.ip&&p.ip.includes('IP65')?'<span class="badge badge-teal" title="'+esc(p.ip)+'">IP65</span>':''}</div></div><div class="pc-specs"><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.output_voltage','Output Voltage')}</span><span class="pc-spec-value">${p.ov}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.rated_power','Rated Power')}</span><span class="pc-spec-value">${p.pkw}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.system_voltage','System Voltage')}</span><span class="pc-spec-value">${p.sv}</span></div>${p.t.toLowerCase().includes('power inverter')?'':'<div class="pc-spec-row"><span class="pc-spec-label">'+t('catalog.spec.pv_max_input','PV Max Input')+'</span><span class="pc-spec-value">'+p.pv+'</span></div>'}${p.t.toLowerCase().includes('batteryless')||p.t.toLowerCase().includes('power inverter')?'':'<div class="pc-spec-row"><span class="pc-spec-label">'+t('catalog.spec.max_charge','Max Charge')+'</span><span class="pc-spec-value">'+p.cc+'</span></div>'}<div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.size_weight','Size / Weight')}</span><span class="pc-spec-value">${p.sz} / ${p.wt}</span></div></div><div class="pc-actions"><a href="${getManualUrl('inverters',p)}" target="_blank" rel="noopener" class="pc-btn-manual">${t('catalog.btn.manual','Manual')}</a>${p.url?`<a href="${p.url}" target="_blank" rel="noopener" class="pc-btn-product">${t('catalog.btn.product_page','Product Page')}</a>`:`<button class="pc-btn-product pc-btn-disabled" disabled>${t('catalog.btn.coming_soon','Coming Soon')}</button>`}${videoActionBtn(p.m)}<button class="pc-btn-collect ${window.isCollected('inverters',p.m)?'collected':''}" onclick="event.stopPropagation();window.toggleCollect('inverters','${p.m}','${p.st}')" title="${window.isCollected('inverters',p.m)?t('catalog.tooltip.remove','Remove from collection'):t('catalog.tooltip.add','Add to collection')}">${window.isCollected('inverters',p.m)?'\u2605':'\u2606'}</button></div></div>`).join('')}</div>`;
  }
  if(tab==='controllers'){
    return `<div class="catalog-grid">${products.map(p=>`<div class="product-card"><div class="pc-accent"></div><div class="pc-header"><span class="pc-model">${p.m}</span><div class="pc-badges">${p.ty.split(',').map(tt=>{const tp=tt.trim().toLowerCase();const cls=tp==='pwm'?'badge-orange':tp==='boost'?'badge-purple':'badge-blue';return '<span class="badge '+cls+'">'+tt.trim()+'</span>'}).join('')}${p.rd!=='No'?`<span class="badge badge-purple">${t('catalog.badge.display','Display')}</span>`:''}${p.ip&&p.ip!=='IP20'?`<span class="badge badge-teal">${p.ip}</span>`:''}</div></div><div class="pc-specs"><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.charge_current','Charge Current')}</span><span class="pc-spec-value">${p.c}A</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.system_voltage','System Voltage')}</span><span class="pc-spec-value">${p.sv}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.pv_max_voc','PV Max VOC')}</span><span class="pc-spec-value">${p.voc}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.pv_max_power','PV Max Power')}</span><span class="pc-spec-value">${p.pp}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.parallel','Parallel')}</span><span class="pc-spec-value">${p.pa}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.ip_rating','IP Rating')}</span><span class="pc-spec-value">${p.ip||'\u2014'}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.size_weight','Size / Weight')}</span><span class="pc-spec-value">${p.sz} / ${p.wt}</span></div></div><div class="pc-actions"><a href="${getManualUrl('controllers',p)}" target="_blank" rel="noopener" class="pc-btn-manual">${t('catalog.btn.manual','Manual')}</a>${p.url?`<a href="${p.url}" target="_blank" rel="noopener" class="pc-btn-product">${t('catalog.btn.product_page','Product Page')}</a>`:`<button class="pc-btn-product pc-btn-disabled" disabled>${t('catalog.btn.coming_soon','Coming Soon')}</button>`}${videoActionBtn(p.m)}<button class="pc-btn-collect ${window.isCollected('controllers',p.m)?'collected':''}" onclick="event.stopPropagation();window.toggleCollect('controllers','${p.m}')" title="${window.isCollected('controllers',p.m)?t('catalog.tooltip.remove','Remove from collection'):t('catalog.tooltip.add','Add to collection')}">${window.isCollected('controllers',p.m)?'\u2605':'\u2606'}</button></div></div>`).join('')}</div>`;
  }
  if(tab==='lithium'){
    return `<div class="catalog-grid">${products.map(p=>{
      const isCell=p.ct==='cell';
      if(isCell){
        return `<div class="product-card"><div class="pc-accent"></div><div class="pc-header"><span class="pc-model">${p.m}</span><div class="pc-badges"><span class="badge badge-teal">${p.ff}</span></div></div><div class="pc-specs"><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.capacity','Capacity')}</span><span class="pc-spec-value">${p.ah}Ah / ${p.wh}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.nominal_voltage','Nominal Voltage')}</span><span class="pc-spec-value">${p.sv}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.max_charge_discharge','Max Charge / Discharge')}</span><span class="pc-spec-value">${p.mc} / ${p.md}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.series_limit','Series Limit')}</span><span class="pc-spec-value">${p.sl}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.cycle_life','Cycle Life')}</span><span class="pc-spec-value">${p.cl}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.size_weight','Size / Weight')}</span><span class="pc-spec-value">${p.sz} / ${p.wt}</span></div></div><div class="pc-actions">${p.url?`<a href="${p.url}" target="_blank" rel="noopener" class="pc-btn-product">${t('catalog.btn.product_page','Product Page')}</a>`:`<button class="pc-btn-product pc-btn-disabled" disabled>${t('catalog.btn.coming_soon','Coming Soon')}</button>`}${videoActionBtn(p.m)}<button class="pc-btn-collect ${window.isCollected('cells',p.m)?'collected':''}" onclick="event.stopPropagation();window.toggleCollect('cells','${esc(p.m)}')" title="${window.isCollected('cells',p.m)?t('catalog.tooltip.remove','Remove from collection'):t('catalog.tooltip.add','Add to collection')}">${window.isCollected('cells',p.m)?'\u2605':'\u2606'}</button></div></div>`;
      }
      return `<div class="product-card"><div class="pc-accent"></div><div class="pc-header"><span class="pc-model">${p.m}</span><div class="pc-badges"><span class="badge badge-blue">${p.ff}</span>${p.ip&&p.ip.includes('IP65')?'<span class="badge badge-teal" title="'+esc(p.ip)+'">IP65</span>':''}</div></div><div class="pc-specs"><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.capacity','Capacity')}</span><span class="pc-spec-value">${p.ah}Ah / ${p.wh}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.system_voltage','System Voltage')}</span><span class="pc-spec-value">${p.sv}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.max_charge_discharge','Max Charge / Discharge')}</span><span class="pc-spec-value">${p.mc}A / ${p.md}A</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.series_parallel_limit','Series / Parallel Limit')}</span><span class="pc-spec-value">${p.sl}S / ${p.pl}P</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.cycle_life','Cycle Life')}</span><span class="pc-spec-value">${p.cl}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.bms_communication','BMS Communication')}</span><span class="pc-spec-value">${p.bms}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.size_weight','Size / Weight')}</span><span class="pc-spec-value">${p.sz} / ${p.wt}</span></div></div><div class="pc-actions"><a href="${getManualUrl('lithium',p)}" target="_blank" rel="noopener" class="pc-btn-manual">${t('catalog.btn.manual','Manual')}</a>${p.url?`<a href="${p.url}" target="_blank" rel="noopener" class="pc-btn-product">${t('catalog.btn.product_page','Product Page')}</a>`:`<button class="pc-btn-product pc-btn-disabled" disabled>${t('catalog.btn.coming_soon','Coming Soon')}</button>`}${videoActionBtn(p.m)}<button class="pc-btn-collect ${window.isCollected('lithium',p.m)?'collected':''}" onclick="event.stopPropagation();window.toggleCollect('lithium','${p.m}')" title="${window.isCollected('lithium',p.m)?t('catalog.tooltip.remove','Remove from collection'):t('catalog.tooltip.add','Add to collection')}">${window.isCollected('lithium',p.m)?'\u2605':'\u2606'}</button></div></div>`;
    }).join('')}</div>${products.length<=2&&!hasActiveFilter('lithium')?lowCTA():''}`;
  }
  if(tab==='ess'){
    return `<div class="catalog-grid">${products.map(p=>`<div class="product-card"><div class="pc-accent"></div><div class="pc-header"><span class="pc-model">${p.m}</span><div class="pc-badges"><span class="badge ${p.st==='eu'?'badge-blue':'badge-orange'}">${p.st.toUpperCase()}</span></div></div><div class="pc-specs"><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.battery_capacity','Battery Capacity')}</span><span class="pc-spec-value">${p.bc}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.pv_voc','PV VOC')}</span><span class="pc-spec-value">${p.voc}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.output_voltage','Output Voltage')}</span><span class="pc-spec-value">${p.ov}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.rated_power','Rated Power')}</span><span class="pc-spec-value">${p.pkw}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.system_voltage','System Voltage')}</span><span class="pc-spec-value">${p.sv}</span></div><div class="pc-spec-row"><span class="pc-spec-label">${t('catalog.spec.size_weight','Size / Weight')}</span><span class="pc-spec-value">${p.sz} / ${p.wt}</span></div></div><div class="pc-actions"><a href="${getManualUrl('ess',p)}" target="_blank" rel="noopener" class="pc-btn-manual">${t('catalog.btn.manual','Manual')}</a>${p.url?`<a href="${p.url}" target="_blank" rel="noopener" class="pc-btn-product">${t('catalog.btn.product_page','Product Page')}</a>`:`<button class="pc-btn-product pc-btn-disabled" disabled>${t('catalog.btn.coming_soon','Coming Soon')}</button>`}${videoActionBtn(p.m)}<button class="pc-btn-collect ${window.isCollected('ess',p.m)?'collected':''}" onclick="event.stopPropagation();window.toggleCollect('ess','${p.m}')" title="${window.isCollected('ess',p.m)?t('catalog.tooltip.remove','Remove from collection'):t('catalog.tooltip.add','Add to collection')}">${window.isCollected('ess',p.m)?'\u2605':'\u2606'}</button></div></div>`).join('')}</div>${products.length>4?lowCTA():''}`;
  }
  return '';
}

export function updateCCnt(){
  const el=document.getElementById('ccnt');
  if(el)el.textContent=getFiltered().length;
}

export function renderCCBar(){
  return `<div class="catalog-contact-bar"><div class="ccb-text"><div class="ccb-title">${t('catalog.bar.title','Need help finding the right product?')}</div><div class="ccb-desc">${t('catalog.bar.desc','Our sales team is ready to assist with technical specifications, bulk pricing, and custom configurations.')}</div><a href="mailto:support@powmr.com" class="ccb-email">\u2709 support@powmr.com</a></div><div class="ccb-actions"><button class="btn btn-primary btn-lg" onclick="window.openContact('')">${t('catalog.bar.btn','GET A QUOTE →')}</button></div></div>`;
}
