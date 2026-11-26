const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const svg = (body, viewBox='0 0 460 210', label='Data chart', attributes='') => `<svg class="chart-svg" viewBox="${viewBox}" role="img" aria-label="${escape(label)}" ${attributes}>${body}</svg>`;
const text = (x,y,value,anchor='middle',className='axis-label') => `<text x="${x}" y="${y}" text-anchor="${anchor}" class="${className}">${escape(value)}</text>`;

export function lineChart(data, options={}) {
  const width=options.wide?1260:460, height=options.wide?240:210, left=options.wide?72:44, right=options.wide?24:18, top=options.wide?25:21, bottom=options.wide?42:37;
  const values=data.map(d=>d.value), lo=options.min ?? Math.min(...values)-Math.max(0.3,(Math.max(...values)-Math.min(...values))*0.18), hi=options.max ?? Math.max(...values)+Math.max(0.3,(Math.max(...values)-Math.min(...values))*0.18);
  const px=i=>left+i*(width-left-right)/Math.max(1,data.length-1), py=v=>top+(hi-v)*(height-top-bottom)/(hi-lo);
  const points=data.map((d,i)=>`${px(i)},${py(d.value)}`).join(' ');
  let body='';
  for(let i=0;i<4;i++){const y=top+i*(height-top-bottom)/3,v=hi-i*(hi-lo)/3;body+=`<line class="grid-line" x1="${left}" x2="${width-right}" y1="${y}" y2="${y}"/>${text(left-9,y+4,`${v.toFixed(options.decimals ?? 1)}${options.suffix ?? ''}`,'end')}`;}
  body+=`<polyline class="chart-line" points="${points}"/>`;
  data.forEach((d,i)=>{body+=`<circle class="chart-dot" cx="${px(i)}" cy="${py(d.value)}" r="${options.wide?5.2:4.2}"><title>${escape(d.year)}: ${escape(d.label)}</title></circle>${options.valueLabels?text(px(i),py(d.value)-11,d.label,'middle','point-value'):''}${text(px(i),height-10,d.year)}`;});
  return svg(body,`0 0 ${width} ${height}`,options.label ?? 'Trend line chart');
}

export function barChart(data, options={}) {
  const width=460,height=210,left=43,right=17,top=23,bottom=37, high=Math.max(0,...data.map(d=>d.value))*1.17, low=Math.min(0,...data.map(d=>d.value))*1.2, span=high-low||1;
  const slot=(width-left-right)/data.length, yZero=top+high/span*(height-top-bottom), scale=(height-top-bottom)/span;
  let body=`<line class="axis-line" x1="${left}" x2="${width-right}" y1="${yZero}" y2="${yZero}"/>`;
  data.forEach((d,i)=>{const x=left+i*slot+slot*.19, y=d.value>=0?yZero-d.value*scale:yZero, h=Math.max(2,Math.abs(d.value)*scale), labelY=d.value<0?y+h+13:y-7;body+=`<rect class="bar ${d.value<0?'negative':''}" x="${x}" y="${y}" width="${slot*.62}" height="${h}" rx="5"><title>${escape(d.year)}: ${escape(d.label)}</title></rect>${text(x+slot*.31,labelY,d.label,'middle','bar-value')}${text(x+slot*.31,height-10,d.year)}`;});
  return svg(body,`0 0 ${width} ${height}`,options.label ?? 'Bar chart');
}

export function donutChart(parts, options={}) {
  const total=parts.reduce((sum,p)=>sum+p.value,0), cx=112,cy=104,r=67, circumference=2*Math.PI*r; let offset=0;
  const rings=parts.map(p=>{const length=circumference*p.value/total, node=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="21" stroke-dasharray="${length} ${circumference-length}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${escape(p.label)} ${p.value}%</title></circle>`;offset+=length;return node;}).join('');
  let body=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8e3d6" stroke-width="21"/>${rings}${text(cx,cy-3,options.center ?? `${total}%`,'middle','donut-center')}${text(cx,cy+17,options.sub ?? 'of population','middle','donut-sub')}`;
  parts.forEach((p,i)=>{const y=73+i*38;body+=`<circle cx="239" cy="${y-4}" r="5" fill="${p.color}"/>${text(252,y,p.label,'start','legend-label')}${text(432,y,`${p.value}%`,'end','legend-value')}`;});
  return svg(body,'0 0 460 210',options.label ?? 'Donut chart');
}

export function pyramidChart(bands) {
  const width=460,height=370,left=220, top=19, row=19.2, max=Math.max(...bands.flatMap(d=>[d.male,d.female]));
  let body=`<line class="axis-line" x1="${left}" x2="${left}" y1="${top-5}" y2="${top+bands.length*row}"/>${text(left-8,13,'Male','end','pyramid-key')}${text(left+8,13,'Female','start','pyramid-key')}`;
  bands.forEach((d,i)=>{const y=top+i*row,w=d.male/max*124, wf=d.female/max*124;body+=`<rect class="pyramid-male" x="${left-w}" y="${y}" width="${w}" height="13" rx="3"><title>${d.age} male ${d.male}%</title></rect><rect class="pyramid-female" x="${left}" y="${y}" width="${wf}" height="13" rx="3"><title>${d.age} female ${d.female}%</title></rect>${text(left-134,y+10,d.age,'end','pyramid-age')}`;});
  return svg(body,`0 0 ${width} ${height}`,'Indonesia population pyramid by five-year age band, 2024 projection');
}

export function tileMap(rows, selected='West Java') {
  const max=Math.max(...rows.map(r=>r.pop));
  const mapPositions={
    'North Sumatra':[180,91],'West Sumatra':[145,126],Riau:[193,123],'South Sumatra':[239,139],Lampung:[281,158],
    Banten:[355,181],Jakarta:[397,157],'West Java':[397,199],'Central Java':[440,178],'East Java':[483,199],
  };
  const tiles=rows.map(r=>{const [x,y]=mapPositions[r.name]??[r.x,r.y],opacity=.48+r.pop/max*.5;return `<g class="map-tile ${r.name===selected?'selected':''}" data-region="${escape(r.name)}" role="button" tabindex="0" aria-label="Select ${escape(r.name)}"><rect x="${x}" y="${y}" width="38" height="32" rx="7" fill="rgba(17,88,75,${opacity})"/><text x="${x+19}" y="${y+22}" text-anchor="middle">${escape(r.name.split(' ').map(s=>s[0]).join(''))}</text><title>${escape(r.name)} · ${r.pop}m</title></g>`;}).join('');
  const labels='<text class="map-label" x="115" y="75">SUMATRA</text><text class="map-label" x="398" y="244">JAVA</text><text class="map-label" x="440" y="82">KALIMANTAN</text><text class="map-label" x="685" y="77">SULAWESI</text><text class="map-label" x="802" y="119">MALUKU</text><text class="map-label" x="864" y="234">PAPUA</text><text class="map-label" x="568" y="245">BALI · NUSA TENGGARA</text>';
  return svg(`<path class="island-line" d="M92 101l56-32 77 10 30 30-39 42-85 5-43-24zM324 186l62-15 71 12 63 6-33 17-80 6-74-9zM414 100l66-26 91 24-11 50-59 20-70-29zM647 96l25-22 17 24 38-17 27 17-30 21 9 37-28 21-20-28-34 12-14-29zM845 147l81-34 84 40-10 45-71 21-77-29z"/>${tiles}${labels}`,'0 50 1000 210','Schematic map of Indonesia regions; click a tile to select a province','preserveAspectRatio="none"');
}

export function sparkline(data, color='#1e7569') {
  const values=data.map(d=>d.value), min=Math.min(...values), max=Math.max(...values), span=max-min||1;
  const points=values.map((v,i)=>`${i*38},${35-(v-min)/span*27}`).join(' ');
  return `<svg class="sparkline" viewBox="0 0 152 44" aria-hidden="true"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${(values.length-1)*38}" cy="${35-(values.at(-1)-min)/span*27}" r="3.5" fill="${color}"/></svg>`;
}
