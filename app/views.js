import { ageBands, growth, hdi, indicators, inflation, pages, population, poverty, releases, sectors, trade, unemployment } from './data.js';
import { nationalRegion, regions } from './regions.js';
import { barChart, donutChart, lineChart, pyramidChart, tileMap } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const src = (source, year) => `<span class="source-note">${esc(source)} · ${esc(year)}</span>`;
const card = (label,value,source,year,extra='') => `<article class="stat-card"><div class="stat-label">${esc(label)}</div><strong>${esc(value)}</strong>${extra}<small>${esc(source)} · ${esc(year)}</small></article>`;
const panel = (title, sub, body, cls='') => `<section class="panel ${cls}"><div class="panel-head"><div><h2>${title}</h2>${sub?`<p>${sub}</p>`:''}</div></div>${body}</section>`;
const table = (headers, rows, id='') => `<div class="table-scroll"><table${id?` id="${id}"`:''}><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
const dataRows = (series, unit='') => series.map(d=>`<tr><td>${esc(d.year)}</td><td class="num">${esc(d.label)}${unit}</td><td>${esc(d.source)}</td></tr>`);
const title = (eyebrow, heading, dek) => `<div class="page-title"><div class="eyebrow">${eyebrow}</div><h1>${heading}</h1><p>${dek}</p></div>`;
const smallLink = page => `<a class="section-link" href="#${page.id}"><span>${esc(page.label)}</span><b>↗</b></a>`;

export function overviewPage() {
  const values=[['Population','283.5m','BPS','2024 estimate','↑ 1.1% annual growth'],['GDP growth','5.03%','BPS','2024','Real annual change'],['Inflation','1.57%','BPS','Dec 2024 y/y','Consumer prices'],['Unemployment','4.91%','BPS Sakernas','Aug 2024','Open unemployment'],['Poverty','8.57%','BPS','Sep 2024','National poverty line'],['Life expectancy','74.2 years','BPS projection','2024','At birth']];
  const stats=values.map(([a,b,c,d,e])=>card(a,b,c,d,`<em>${e}</em>`)).join('');
  const charts=[['People',lineChart(population,{suffix:'m',decimals:0,label:'Population, 2020 to 2024'})],['Output',barChart(growth,{label:'Real GDP growth, 2020 to 2024'})],['Prices',lineChart(inflation,{suffix:'%',decimals:1,label:'December inflation, 2020 to 2024'})],['Poverty',lineChart(poverty,{suffix:'%',decimals:1,label:'Poverty rate, 2020 to 2024'})]];
  const mini=charts.map(([label,chart])=>`<article class="mini-chart"><div class="mini-title">${label}<span>2020—24 · BPS</span></div>${chart}</article>`).join('');
  const top=regions.slice(0,5).map(r=>`<div class="teaser-row"><span>${esc(r.name)}</span><div class="teaser-track"><i style="width:${r.pop/50.3*100}%"></i></div><b>${r.pop}m</b></div>`).join('');
  return `<section class="hero"><div><div class="eyebrow">ARCHIPELAGO · 38 PROVINCES · DATA THROUGH 2024</div><h1>Indonesia<br><span>in Numbers</span></h1><p>A living statistical portrait of the world’s largest island nation — people, prosperity and place, grounded in official data.</p></div><div class="hero-seal"><span>ID</span><b>National<br>atlas</b><small>EDITION 2025</small></div></section>
    <section class="headline-grid">${stats}</section>
    <section class="atlas-section"><div class="section-heading"><div><div class="eyebrow">A COUNTRY, IN FOUR LINES</div><h2>Today’s atlas</h2></div><a href="#/methods">Sources & methods <b>↗</b></a></div><div class="mini-grid">${mini}</div></section>
    <section class="overview-lower"><div class="index-block"><div class="eyebrow">EXPLORE THE ATLAS</div><h2>Find your numbers</h2><div class="section-index">${pages.slice(1).map(smallLink).join('')}</div></div><div class="teaser-block"><div class="eyebrow">WHERE PEOPLE LIVE</div><h2>Five largest provinces</h2><span class="source-note">Population · BPS 2024 estimates</span>${top}<a class="text-link" href="#/regions">Explore all 38 provinces <b>→</b></a></div></section>
    <section class="release-section"><div class="section-heading"><div><div class="eyebrow">FRESH FROM THE TABLES</div><h2>Latest releases</h2></div><span class="section-meta">Official national series</span></div><div class="release-grid">${releases.map(r=>`<article class="release-item"><time>${r.date}</time><b>${r.title}</b><span>${r.detail}</span><strong>${r.value}</strong></article>`).join('')}</div></section>`;
}

export function populationPage() {
  const all=population;
  const pyramidPanel=panel('Age profile','Population share by five-year age band · 2024 projection',`<div class="pyramid-wrap">${pyramidChart(ageBands)}</div><div class="legend-inline"><span><i class="swatch male"></i>Male</span><span><i class="swatch female"></i>Female</span>${src('BPS population projection','2024')}</div>`,'pyramid-panel');
  const ages=[{label:'0–14 years',value:23.7,color:'#d7a84b'},{label:'15–64 years',value:69.3,color:'#327c70'},{label:'65+ years',value:7,color:'#aec8bf'}];
  const agePanel=panel('Age structure','A broad working-age majority',`${donutChart(ages,{center:'69.3%',sub:'working age',label:'Age structure of Indonesia in 2024'})}<div class="chart-source">${src('BPS population projection','2024')}</div>`,'age-panel');
  const rows=dataRows(all,' million');
  const seriesPanel=panel('Population trajectory','BPS mid-year estimates · millions · select a range to focus the series',`<div class="range-control" role="group" aria-label="Population chart year range"><button class="control active" data-range="all">All years</button><button class="control" data-range="recent">2022–2024</button></div><div id="population-chart">${lineChart(all,{suffix:'m',decimals:1,wide:true,valueLabels:true,label:'Indonesia population in millions'})}</div>`, 'trend-panel');
  const seriesTable=panel('Population series','Census benchmark and subsequent estimates.',`${table(['Year','Population','Source'],rows,'population-table')}<button class="download" data-download="population-table">Download CSV ↓</button>`,'flush-panel');
  return `<div class="population-page">${title('PEOPLE · 280 MILLION AND GROWING','Population','A young, urbanising archipelago with a large working-age population and 38 provinces.')}
    ${seriesPanel}
    <div class="population-visuals">${pyramidPanel}<div class="population-side">${agePanel}<div class="population-table-panel">${seriesTable}</div></div></div>
    <div class="metric-banner">${card('Population estimate','283.5m','BPS','2024','<em>+1.1% average yearly growth</em>')}${card('Life expectancy','74.2 years','BPS projection','2024','<em>Up from 73.9 years in 2023</em>')}${card('Fertility','2.1 children','BPS','2023','<em>Near replacement level</em>')}${card('Urban population','59%','UN / BPS projection','2024','<em>About 167 million people</em>')}</div>
    <div class="detail-grid"><div class="fact-callout"><div class="eyebrow">PEOPLE PER SQUARE KILOMETRE</div><strong>148</strong><p>National average density in 2024. Java concentrates people: West Java alone is home to 50.3 million.</p>${src('BPS population & area estimates','2024')}</div><div class="fact-callout teal-callout"><div class="eyebrow">DEMOGRAPHIC WINDOW</div><strong>44.3</strong><p>Dependants per 100 people of working age. The 15–64 cohort is about 69.3% of residents.</p>${src('BPS population projection','2024')}</div></div></div>`;
}

const economySeries={growth, inflation, exports:[{year:2020,value:163.2,label:'$163.2bn',source:'BPS, 2020'},{year:2021,value:231.6,label:'$231.6bn',source:'BPS, 2021'},{year:2022,value:291.9,label:'$291.9bn',source:'BPS, 2022'},{year:2023,value:258.8,label:'$258.8bn',source:'BPS, 2023'},{year:2024,value:264.7,label:'$264.7bn',source:'BPS, 2024'}]};
export function economyPage() {
  const tradeCards=`<div class="trade-cards">${card('Exports','$264.7bn','BPS','2024','<em>Goods shipped abroad</em>')}${card('Imports','$233.7bn','BPS','2024','<em>Goods purchased</em>')}${card('Trade balance','+$31.0bn','BPS','2024','<em>Merchandise surplus</em>')}</div>`;
  const sector=`<div class="stacked-bar">${sectors.map(s=>`<i style="width:${s.value}%;background:${s.color}"></i>`).join('')}</div><div class="sector-legend">${sectors.map(s=>`<span><i style="background:${s.color}"></i>${s.label}<b>${s.value}%</b></span>`).join('')}</div>${src('BPS national accounts','2024')}`;
  const metricButtons=['growth','inflation','exports'].map((v,i)=>`<button class="control ${i===0?'active':''}" data-metric="${v}">${['GDP growth','Inflation','Exports'][i]}</button>`).join('');
  return `${title('ECONOMY · STEADY EXPANSION','Economy','Growth, prices and trade — a compact view of Indonesia’s changing economic scale.')}
    <div class="economy-lead"><div>${card('GDP per capita','$4,925','World Bank','2024','<em>$4,876 in 2023</em>')}</div><div class="economy-note"><div class="eyebrow">NATIONAL ACCOUNTS</div><h2>Output grew 5.03% in 2024</h2><p>Real gross domestic product grew at a similar pace to 2023, following a strong post-pandemic rebound. GDP per capita in current US dollars was approximately $4,925.</p>${src('BPS; World Bank','2024')}</div></div>
    ${panel('Economic indicators','Switch the measure to redraw its chart and data table.',`<div class="range-control metric-switch" role="group" aria-label="Choose economic indicator">${metricButtons}</div><div id="economy-chart">${barChart(growth,{label:'GDP growth 2020 to 2024'})}</div><div id="economy-table">${table(['Year','Measure','Source'],dataRows(growth),'economy-visible-table')}</div><button class="download" data-download="economy-visible-table">Download CSV ↓</button>`,'trend-panel')}
    <div class="economy-lower">${panel('Merchandise trade','A positive goods balance in 2024',`${tradeCards}${src(trade.source,'2024')}`,'trade-panel')}${panel('GDP by sector','Share of gross value added · shares sum to 100%',sector,'sector-panel')}</div>
    ${panel('Inflation over time','Consumer prices, December year-on-year',`${lineChart(inflation,{suffix:'%',decimals:1,label:'December inflation 2020 to 2024'})}<div class="chart-source">${src('BPS consumer price statistics','2020–2024')}</div>`,'trend-panel')}`;
}

export function workPage() {
  const unemploymentBlock=panel('Unemployment','Open unemployment rate · Sakernas labor-force survey',`${lineChart(unemployment,{suffix:'%',decimals:1,label:'Unemployment rate in Indonesia'})}<div class="chart-source">${src('BPS Sakernas','Aug 2020–Aug 2024')}</div><div class="explainer"><b>How to read this</b><p>BPS classifies people as unemployed when they have no work, are seeking work or preparing a business, and are available to work. Sakernas is a household sample survey, not a count of everyone without a job.</p></div>`,'trend-panel');
  const povertyBlock=panel('Poverty','Share of people below the national poverty line',`${lineChart(poverty,{suffix:'%',decimals:1,label:'Poverty rate in Indonesia'})}<div class="chart-source">${src('BPS poverty statistics','2020–Sep 2024')}</div><div class="explainer"><b>What the poverty line means</b><p>The line prices a basic food and non-food basket. A person is counted as poor when monthly per-capita expenditure falls below the relevant provincial urban or rural threshold.</p></div>`,'trend-panel');
  return `${title('SOCIETY · OPPORTUNITY AND WELLBEING','Work & welfare','Employment, living standards, education and digital access — with definitions for context.')}
    <div class="work-top"><div>${card('Human Development Index','75.02','BPS','2024','<em>74.39 in 2023</em>')}${barChart(hdi,{label:'Human Development Index 2022 through 2024'})}${src('BPS','2022–2024')}</div><div>${card('Gini ratio','0.381','BPS','Sep 2024','<em>0.388 in Mar 2024</em>')}<div class="inequality-meter"><span>More equal</span><i><b style="left:38.1%"></b></i><span>More unequal</span></div><p class="compact-copy">Lower values indicate a more equal distribution of household expenditure; 0 represents perfect equality.</p></div><div>${card('Literacy','96.7%','BPS','2023','<em>People aged 15+</em>')}${card('Internet users','221.6m · 79.5%','APJII','2024','<em>Nearly 4 in 5 residents</em>')}</div></div>
    <div class="work-charts">${unemploymentBlock}${povertyBlock}</div>
    <div class="interpretation"><div class="eyebrow">AT A GLANCE</div><h2>More than a headline</h2><p>Indonesia’s poverty rate and unemployment rate have both eased from pandemic-era levels, while access to education and the internet shapes who can take part in new opportunities. These indicators are measured in different ways and on different schedules; compare like with like, and check the source notes before interpreting a change.</p>${src('BPS; APJII','2023–2024')}</div>`;
}

function regionTable(rows) {
  return `<div class="table-scroll"><table id="regions-table"><thead><tr><th>Province</th><th><button class="sort-button" data-sort="pop">Population ↕</button></th><th><button class="sort-button" data-sort="growth">Growth ↕</button></th><th><button class="sort-button" data-sort="density">Density ↕</button></th><th><button class="sort-button" data-sort="hdi">HDI ↕</button></th></tr></thead><tbody>${rows.map(r=>`<tr data-region-row="${esc(r.name)}"><td><button class="region-select" data-region="${esc(r.name)}">${esc(r.name)}</button></td><td>${r.pop}m</td><td>${r.growth}%</td><td>${r.density.toLocaleString('en-US')}</td><td>${r.hdi}</td></tr>`).join('')}</tbody></table></div>`;
}
export function regionsPage(selected='West Java') {
  const region=regions.find(r=>r.name===selected)||regions[0];
  const selects=which=>`<select id="${which}-select" aria-label="${which==='compare-a'?'First province':'Second province'}">${regions.map(r=>`<option value="${esc(r.name)}" ${r.name===(which==='compare-a'?region.name:'East Java')?'selected':''}>${esc(r.name)}</option>`).join('')}</select>`;
  const choices=`<div class="compare-controls">${selects('compare-a')}<span>versus</span>${selects('compare-b')}</div><div id="compare-chart" class="compare-bars"></div>`;
  return `${title('PROVINCES · 16 OF 38 SHOWN','Explore Indonesia’s regions','Select a map tile, search the province table and compare population, growth, density and human development.')}
    <div class="region-map-panel">${panel('The archipelago','Schematic province tiles · darker tiles indicate larger populations',`${tileMap(regions,region.name)}<div class="map-key"><span><i></i>Smaller population</span><span><i></i>Larger population</span><b>Click any tile to select</b></div>`,'map-card')}</div>
    <div class="region-layout"><div class="region-table-panel">${panel('Province data','BPS 2024 estimates · use search and sortable column headings',`<div class="table-tools"><input id="region-search" type="search" placeholder="Filter provinces…" aria-label="Filter provinces"><span id="region-count">16 provinces</span></div><div id="region-table-wrap">${regionTable(regions)}</div>`,'region-data-panel')}</div><aside class="region-side"><section id="region-detail" class="region-detail">${regionDetail(region)}</section>${panel('Compare provinces','Choose two provinces to compare populations.',choices,'compare-panel')}</aside></div>`;
}
function regionDetail(r) {
  const pct=Math.min(100,r.pop/nationalRegion.population*100);
  return `<div class="eyebrow">SELECTED PROVINCE · BPS 2024 ESTIMATE</div><h2>${esc(r.name)}</h2><div class="detail-big">${r.pop}<small> million people</small></div><div class="compare-track"><i style="width:${Math.max(4,pct)}%"></i></div><div class="track-caption">${r.pop}m · national population 283.5m</div><div class="region-facts"><span>Annual growth<b>${r.growth}%</b></span><span>Density<b>${r.density.toLocaleString('en-US')} / km²</b></span><span>Human development<b>${r.hdi}</b></span></div><small class="source-note">Population, density, growth and HDI · BPS 2024 estimates</small>`;
}

const methods = [
  ['Population','BPS Population Census; BPS estimates','2020; 2021–2024','Residents at mid-year; census benchmark and subsequent estimates.'],
  ['GDP growth','BPS national accounts','2020–2024','Annual real GDP growth at constant prices.'],
  ['GDP per capita','World Bank','2023–2024','GDP per capita in current US dollars.'],
  ['Inflation','BPS consumer price index','Dec 2020–Dec 2024','December year-on-year headline CPI inflation.'],
  ['Unemployment','BPS Sakernas','Aug 2020–Aug 2024','Open unemployment rate from the national labor-force survey.'],
  ['Poverty','BPS poverty statistics','Sep 2020–Sep 2024','Share of people with expenditure below the national poverty line.'],
  ['Life expectancy','BPS population projection','2023–2024','Expected years of life at birth.'],
  ['Fertility','BPS','2023','Total fertility rate, births per woman.'],
  ['Internet use','APJII survey','2024','Estimated internet users and share of population.'],
  ['Literacy','BPS','2023','Literacy rate, population aged 15 and over.'],
  ['Human Development Index','BPS','2022–2024','Composite health, education and standard-of-living index.'],
  ['Gini ratio','BPS expenditure survey','Mar/Sep 2024','Distribution of household expenditure; 0 is equality, 1 is inequality.'],
  ['Exports & imports','BPS trade statistics','2024','Merchandise trade values in current US dollars.'],
  ['Rice production','BPS crop statistics','2024','Dry unhusked grain production: approximately 53.1 million tonnes.'],
  ['Age structure','BPS population projection','2024','Population shares aged 0–14, 15–64 and 65+.'],
  ['Urban population','UN / BPS projection','2024','Share of residents living in urban areas.'],
  ['Provincial population','BPS regional estimates','2024','Province population, growth, density and HDI estimates.'],
];
export function methodsPage() {
  const rows=methods.map(([a,b,c,d])=>`<tr><td><b>${esc(a)}</b></td><td>${esc(b)}</td><td>${esc(c)}</td><td>${esc(d)}</td></tr>`);
  return `${title('READ THE DATA · DEFINITIONS AND SOURCES','Sources & methods','Every indicator is tied to a publisher, reference period and definition so figures can be checked and cited.')}
    ${panel('Indicator register','Coverage and one-line definitions for the figures used throughout the atlas.',table(['Indicator','Source','Year / period','Definition'],rows),'methods-table-panel')}
    <div class="methods-lower"><section class="citation-box"><div class="eyebrow">HOW TO CITE</div><h2>Reuse with context</h2><p>Indonesia in Numbers: National Statistics Atlas. Indicator name, reference period; original source as listed above; accessed 26 November 2026.</p><p>For formal analysis, cite the original BPS, World Bank, UN or APJII release and its underlying table. Values here are concise headline series.</p></section><section class="quality-box"><div class="eyebrow">DATA QUALITY NOTES</div><h2>Different measures, different clocks</h2><ul><li><b>Census:</b> the 2020 population count is a benchmark; annual population figures after it are estimates.</li><li><b>Surveys:</b> labor and poverty statistics come from sampled households and may be revised or reported for different survey rounds.</li><li><b>Projections:</b> age structure, life expectancy and urban share are modelled estimates, not direct counts.</li><li><b>Rounding:</b> values are shown at useful precision; totals may not sum exactly after rounding.</li></ul></section></div>
    <div class="methods-links"><span>Explore the atlas</span>${pages.slice(0,5).map(smallLink).join('')}</div>`;
}

export function pageTemplate(route, selected='West Java') {
  return ({'/':overviewPage,'/population':populationPage,'/economy':economyPage,'/work':workPage,'/regions':()=>regionsPage(selected),'/methods':methodsPage}[route]||overviewPage)();
}

export { table, dataRows, card };
