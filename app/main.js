import { pages, indicators, population, growth, inflation } from './data.js';
import { regions } from './regions.js';
import { barChart, lineChart } from './charts.js';
import { pageTemplate, table, dataRows } from './views.js';

const app=document.querySelector('#app');
const nav=document.querySelector('#main-nav');
const footer=document.querySelector('#site-footer');
const search=document.querySelector('#site-search');
const results=document.querySelector('#search-results');
const regionState={ selected:'West Java', sort:'pop', direction:-1, query:'' };
const economyState={ metric:'growth' };
let currentRoute='/';
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

nav.innerHTML=pages.map(page=>`<a href="#${page.id}" data-page="${page.id}">${page.label}</a>`).join('');
footer.innerHTML=`<span>© 2025 · Indonesia in Numbers · Figures attributed to original publishers</span><div class="footer-links">${pages.map(page=>`<a href="#${page.id}">${page.label}</a>`).join('')}</div>`;

function routeFromHash(){const path=location.hash.replace(/^#/, '').split('?')[0];return pages.some(page=>page.id===path)?path:'/';}
function renderRoute(route=routeFromHash()){
  currentRoute=route;
  window.__shotReady=false;
  app.innerHTML=pageTemplate(route,regionState.selected);
  nav.querySelectorAll('a').forEach(link=>link.classList.toggle('active',link.dataset.page===route));
  if(route==='/regions'){applyRegionTable();drawCompare();}
  requestAnimationFrame(()=>{window.__shotReady=true;});
}

function applyRegionTable(){
  const body=document.querySelector('#regions-table tbody');if(!body)return;
  const filtered=regions.filter(region=>region.name.toLowerCase().includes(regionState.query.toLowerCase()));
  const ordered=[...filtered].sort((a,b)=>(a[regionState.sort]-b[regionState.sort])*regionState.direction);
  body.innerHTML=ordered.map(region=>`<tr data-region-row="${esc(region.name)}"><td><button class="region-select" data-region="${esc(region.name)}">${esc(region.name)}</button></td><td>${region.pop}m</td><td>${region.growth}%</td><td>${region.density.toLocaleString('en-US')}</td><td>${region.hdi}</td></tr>`).join('');
  const count=document.querySelector('#region-count');if(count)count.textContent=`${filtered.length} of ${regions.length} provinces`;
}

function drawCompare(){
  const target=document.querySelector('#compare-chart');if(!target)return;
  const names=['compare-a','compare-b'].map(id=>document.querySelector(`#${id}-select`)?.value).filter(Boolean);
  target.innerHTML=names.map(name=>{const r=regions.find(row=>row.name===name);return `<div class="compare-row"><span>${esc(r.name)}</span><div><i style="width:${Math.max(3,r.pop/50.3*100)}%"></i></div><b>${r.pop}m</b></div>`;}).join('');
}

function setEconomyMetric(metric){
  economyState.metric=metric;
  const datasets={growth, inflation, exports:[{year:2020,value:163.2,label:'$163.2bn',source:'BPS, 2020'},{year:2021,value:231.6,label:'$231.6bn',source:'BPS, 2021'},{year:2022,value:291.9,label:'$291.9bn',source:'BPS, 2022'},{year:2023,value:258.8,label:'$258.8bn',source:'BPS, 2023'},{year:2024,value:264.7,label:'$264.7bn',source:'BPS, 2024'}]};
  const series=datasets[metric];if(!series)return;
  document.querySelectorAll('[data-metric]').forEach(button=>button.classList.toggle('active',button.dataset.metric===metric));
  const chart=document.querySelector('#economy-chart');
  if(chart)chart.innerHTML=metric==='inflation'?lineChart(series,{suffix:'%',decimals:1,label:'December inflation, 2020 to 2024'}):barChart(series,{label:metric==='growth'?'Real GDP growth, 2020 to 2024':'Merchandise exports in US dollars, 2020 to 2024'});
  const body=document.querySelector('#economy-table');
  const title=metric==='growth'?'Real GDP growth':metric==='inflation'?'December inflation y/y':'Exports, US$ billion';
  if(body)body.innerHTML=table(['Year',title,'Source'],dataRows(series), 'economy-visible-table');
}

function updateSearch(){
  const query=search.value.trim().toLowerCase();
  if(!query){results.hidden=true;results.innerHTML='';return;}
  const pageMatches=pages.filter(page=>page.label.toLowerCase().includes(query)).map(page=>({title:page.label,detail:'Explore this section',value:'Section',href:`#${page.id}`}));
  const indicatorMatches=indicators.filter(item=>`${item.name} ${item.note} ${item.source}`.toLowerCase().includes(query)).map(item=>({title:item.name,detail:`${item.source} · ${item.year}`,value:item.value,href:`#${item.page}`}));
  const matches=[...indicatorMatches,...pageMatches].slice(0,8);
  results.innerHTML=matches.length?matches.map(item=>`<a class="search-result" href="${item.href}"><span><b>${esc(item.title)}</b><small>${esc(item.detail)}</small></span><em>${esc(item.value)}</em></a>`).join(''):'<div class="search-result"><span><b>No matching indicator</b><small>Try population, poverty, trade or work.</small></span></div>';
  results.hidden=false;
}

function downloadVisibleTable(id){
  const element=document.getElementById(id);const rows=[...element.querySelectorAll('tr')].map(row=>[...row.querySelectorAll('th,td')].map(cell=>`"${cell.textContent.trim().replaceAll('"','""')}"`).join(','));
  const blob=new Blob([`\ufeff${rows.join('\r\n')}`],{type:'text/csv;charset=utf-8'});
  const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download=id==='population-table'?'indonesia-population.csv':'indonesia-economy.csv';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

document.addEventListener('click',event=>{
  const routeLink=event.target.closest('a[href^="#/"]');
  if(routeLink){nav.classList.remove('open');document.querySelector('#menu-toggle').setAttribute('aria-expanded','false');results.hidden=true;}
  const menu=event.target.closest('#menu-toggle');
  if(menu){const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');}
  const range=event.target.closest('[data-range]');
  if(range){document.querySelectorAll('[data-range]').forEach(button=>button.classList.toggle('active',button===range));const series=range.dataset.range==='recent'?population.filter(row=>row.year>=2022):population;document.querySelector('#population-chart').innerHTML=lineChart(series,{suffix:'m',decimals:1,wide:true,valueLabels:true,label:'Indonesia population in millions'});}
  const metric=event.target.closest('[data-metric]');if(metric)setEconomyMetric(metric.dataset.metric);
  const sort=event.target.closest('[data-sort]');
  if(sort){const key=sort.dataset.sort;if(regionState.sort===key)regionState.direction*=-1;else{regionState.sort=key;regionState.direction=-1;}applyRegionTable();}
  const selection=event.target.closest('[data-region]');
  if(selection){regionState.selected=selection.dataset.region;if(currentRoute==='/regions')renderRoute('/regions');}
  const download=event.target.closest('[data-download]');if(download)downloadVisibleTable(download.dataset.download);
  if(!event.target.closest('.search-wrap'))results.hidden=true;
});
document.addEventListener('keydown',event=>{
  const tile=event.target.closest('.map-tile');if(tile&&(event.key==='Enter'||event.key===' ')){event.preventDefault();regionState.selected=tile.dataset.region;renderRoute('/regions');}
});
document.addEventListener('input',event=>{
  if(event.target===search)updateSearch();
  if(event.target.id==='region-search'){regionState.query=event.target.value;applyRegionTable();}
});
document.addEventListener('change',event=>{if(event.target.matches('#compare-a-select,#compare-b-select'))drawCompare();});
window.addEventListener('hashchange',()=>renderRoute());
search.addEventListener('focus',()=>{if(search.value.trim())updateSearch();});
renderRoute();

async function runSelftest(){
  const checks=[];const okay=(name,condition)=>checks.push(`${condition?'PASS':'FAIL'} ${name}`);
  try{
    const routes=pages.map(page=>{renderRoute(page.id);return Boolean(app.querySelector('h1')&&app.innerText.length>120);});
    okay('all 6 routes render',routes.every(Boolean));
    const overview=pageTemplate('/');okay('headline figures present',overview.includes('283.5m')&&overview.includes('5.03%')&&overview.includes('8.57%')&&overview.includes('74.2 years'));
    renderRoute('/population');document.querySelector('[data-range="recent"]').click();
    const focusedSeries=document.querySelector('#population-chart').textContent;
    okay('population year range redraws chart',focusedSeries.includes('2022')&&focusedSeries.includes('2024')&&!focusedSeries.includes('2020'));
    renderRoute('/economy');document.querySelector('[data-metric="exports"]').click();
    okay('economy switch redraws chart and table',document.querySelector('#economy-chart svg').getAttribute('aria-label').includes('exports')&&document.querySelector('#economy-visible-table').innerText.includes('$264.7bn'));
    search.value='poverty';search.dispatchEvent(new Event('input',{bubbles:true}));
    okay('header indicator search returns matches',!results.hidden&&(results.textContent||'').includes('8.57%'));
    search.value='';results.hidden=true;
    renderRoute('/regions');
    const filter=document.querySelector('#region-search');filter.value='Bali';filter.dispatchEvent(new Event('input',{bubbles:true}));
    okay('region search filters live',document.querySelectorAll('#regions-table tbody tr').length===1&&document.querySelector('#regions-table tbody').innerText.includes('Bali'));
    filter.value='';filter.dispatchEvent(new Event('input',{bubbles:true}));
    const firstBefore=document.querySelector('#regions-table tbody tr')?.innerText;
    document.querySelector('[data-sort="pop"]').click();
    const firstAfter=document.querySelector('#regions-table tbody tr')?.innerText;
    okay('region sort changes row order',firstBefore!==firstAfter);
    const firstSelect=document.querySelector('#compare-a-select');firstSelect.value='Bali';firstSelect.dispatchEvent(new Event('change',{bubbles:true}));
    okay('province comparison renders',document.querySelectorAll('#compare-chart .compare-row').length===2&&document.querySelector('#compare-chart').innerText.includes('Bali'));
  }catch(error){checks.push(`FAIL self-test exception: ${error.message}`);}
  renderRoute('/');
  const box=document.querySelector('#selftest');box.textContent=checks.join('\n');box.dataset.result=checks.some(line=>line.startsWith('FAIL'))?'FAIL':'PASS';
  window.__shotReady=true;
}

if(new URLSearchParams(location.search).get('selftest')==='1'){
  const box=document.createElement('pre');box.id='selftest';box.textContent='Running atlas checks…';document.body.append(box);
  setTimeout(runSelftest,50);
}
