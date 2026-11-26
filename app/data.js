export const pages = [
  { id:'/', label:'Overview', short:'Atlas' },
  { id:'/population', label:'Population', short:'People' },
  { id:'/economy', label:'Economy', short:'Economy' },
  { id:'/work', label:'Work & welfare', short:'Society' },
  { id:'/regions', label:'Regions', short:'Regions' },
  { id:'/methods', label:'Sources & methods', short:'Methods' },
];

export const population = [
  { year:2020, value:270.2, label:'270.2m', source:'BPS, 2020 Population Census' },
  { year:2021, value:272.7, label:'272.7m', source:'BPS, mid-year estimate 2021' },
  { year:2022, value:275.8, label:'275.8m', source:'BPS, mid-year estimate 2022' },
  { year:2023, value:278.7, label:'278.7m', source:'BPS, mid-year estimate 2023' },
  { year:2024, value:283.5, label:'283.5m', source:'BPS, 2024 estimate' },
];
export const growth = [
  { year:2020, value:-2.07, label:'−2.07%', source:'BPS, 2020' },
  { year:2021, value:3.70, label:'3.70%', source:'BPS, 2021' },
  { year:2022, value:5.31, label:'5.31%', source:'BPS, 2022' },
  { year:2023, value:5.05, label:'5.05%', source:'BPS, 2023' },
  { year:2024, value:5.03, label:'5.03%', source:'BPS, 2024' },
];
export const inflation = [
  { year:2020, value:1.68, label:'1.68%', source:'BPS, December 2020 y/y' },
  { year:2021, value:1.87, label:'1.87%', source:'BPS, December 2021 y/y' },
  { year:2022, value:5.51, label:'5.51%', source:'BPS, December 2022 y/y' },
  { year:2023, value:2.61, label:'2.61%', source:'BPS, December 2023 y/y' },
  { year:2024, value:1.57, label:'1.57%', source:'BPS, December 2024 y/y' },
];
export const unemployment = [
  { year:'Aug 2020', value:7.07, label:'7.07%', source:'BPS Sakernas, August 2020' },
  { year:'Feb 2023', value:5.45, label:'5.45%', source:'BPS Sakernas, February 2023' },
  { year:'Aug 2023', value:5.32, label:'5.32%', source:'BPS Sakernas, August 2023' },
  { year:'Feb 2024', value:4.82, label:'4.82%', source:'BPS Sakernas, February 2024' },
  { year:'Aug 2024', value:4.91, label:'4.91%', source:'BPS Sakernas, August 2024' },
];
export const poverty = [
  { year:'Sep 2020', value:10.19, label:'10.19%', source:'BPS, September 2020' },
  { year:'Sep 2022', value:9.71, label:'9.71%', source:'BPS, September 2022' },
  { year:'Mar 2023', value:9.36, label:'9.36%', source:'BPS, March 2023' },
  { year:'Mar 2024', value:9.03, label:'9.03%', source:'BPS, March 2024' },
  { year:'Sep 2024', value:8.57, label:'8.57%', source:'BPS, September 2024' },
];
export const hdi = [
  { year:2022, value:73.77, label:'73.77', source:'BPS, 2022' },
  { year:2023, value:74.39, label:'74.39', source:'BPS, 2023' },
  { year:2024, value:75.02, label:'75.02', source:'BPS, 2024' },
];
export const indicators = [
  { key:'population', name:'Population', value:'283.5m', year:'2024', source:'BPS', page:'/population', note:'Mid-year population estimate.' },
  { key:'growth', name:'GDP growth', value:'5.03%', year:'2024', source:'BPS', page:'/economy', note:'Annual real GDP growth.' },
  { key:'inflation', name:'Inflation', value:'1.57%', year:'2024', source:'BPS', page:'/economy', note:'December consumer-price inflation, year on year.' },
  { key:'unemployment', name:'Unemployment', value:'4.91%', year:'Aug 2024', source:'BPS', page:'/work', note:'Open unemployment rate from Sakernas.' },
  { key:'poverty', name:'Poverty', value:'8.57%', year:'Sep 2024', source:'BPS', page:'/work', note:'Share below national poverty line.' },
  { key:'life', name:'Life expectancy', value:'74.2 years', year:'2024', source:'BPS projection', page:'/population', note:'Life expectancy at birth.' },
  { key:'fertility', name:'Fertility rate', value:'2.1 births', year:'2023', source:'BPS', page:'/population', note:'Children per woman.' },
  { key:'internet', name:'Internet users', value:'221.6m · 79.5%', year:'2024', source:'APJII', page:'/work', note:'People using the internet.' },
  { key:'literacy', name:'Literacy', value:'96.7%', year:'2023', source:'BPS', page:'/work', note:'Literacy rate.' },
  { key:'hdi', name:'Human Development Index', value:'75.02', year:'2024', source:'BPS', page:'/work', note:'Indonesia HDI.' },
  { key:'gini', name:'Gini ratio', value:'0.381', year:'Sep 2024', source:'BPS', page:'/work', note:'Household expenditure inequality.' },
  { key:'exports', name:'Exports', value:'$264.7bn', year:'2024', source:'BPS', page:'/economy', note:'Merchandise exports.' },
];
export const releases = [
  { date:'15 Jan 2025', title:'Poverty eased to 8.57%', detail:'September 2024 · BPS', value:'8.57%' },
  { date:'6 Feb 2025', title:'2024 growth held at 5.03%', detail:'Annual national accounts · BPS', value:'5.03%' },
  { date:'15 Jan 2025', title:'Inequality edged lower', detail:'Gini ratio, September 2024 · BPS', value:'0.381' },
  { date:'1 Feb 2025', title:'Inflation closed the year at 1.57%', detail:'December 2024 y/y · BPS', value:'1.57%' },
];

export const ageBands = [
  { age:'0–4', male:4.0, female:3.8 }, { age:'5–9', male:4.2, female:4.0 },
  { age:'10–14', male:4.4, female:4.2 }, { age:'15–19', male:4.3, female:4.1 },
  { age:'20–24', male:4.2, female:4.0 }, { age:'25–29', male:4.1, female:4.0 },
  { age:'30–34', male:3.9, female:3.8 }, { age:'35–39', male:3.7, female:3.6 },
  { age:'40–44', male:3.4, female:3.4 }, { age:'45–49', male:3.1, female:3.1 },
  { age:'50–54', male:2.7, female:2.8 }, { age:'55–59', male:2.3, female:2.4 },
  { age:'60–64', male:1.8, female:1.9 }, { age:'65–69', male:1.3, female:1.4 },
  { age:'70–74', male:0.8, female:0.9 }, { age:'75+', male:0.8, female:1.1 },
];

export const trade = { exports:264.7, imports:233.7, balance:31.0, source:'BPS, 2024, US$ billion' };
export const sectors = [
  { label:'Agriculture', value:12.5, color:'#d7a84b' },
  { label:'Industry', value:39.5, color:'#2f8175' },
  { label:'Services', value:48, color:'#a8c7bb' },
];
