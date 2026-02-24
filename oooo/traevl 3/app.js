// ------------------ DATA ------------------
// Using picsum.photos with fixed seeds for reliable images (no API key).
const img = (seed) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/560`;

const PLACES = [
  // ================= ULTRA-BUDGET (₹800–₹1500) =================
  { id:101, name:"Ajmer & Pushkar", location:"Rajasthan", perDay:1200, minDays:2, maxDays:3, crowd:58, transit:3.6,
    months:["Nov","Dec","Jan","Feb"], tags:["temples","heritage","lake"], img: img("ajmer-pushkar") },

  { id:102, name:"Digha Beach", location:"West Bengal", perDay:900, minDays:2, maxDays:3, crowd:46, transit:2.9,
    months:["Nov","Dec","Jan","Feb","Mar"], tags:["beach","cheap","seafood"], img: img("digha") },

  { id:103, name:"Puri & Konark", location:"Odisha", perDay:1300, minDays:2, maxDays:4, crowd:62, transit:3.4,
    months:["Nov","Dec","Jan","Feb","Mar"], tags:["temple","beach","culture"], img: img("puri-konark") },

  { id:104, name:"Gwalior Fort", location:"Madhya Pradesh", perDay:1100, minDays:2, maxDays:3, crowd:40, transit:3.7,
    months:["Nov","Dec","Jan"], tags:["fort","heritage","budget"], img: img("gwalior") },

  { id:105, name:"Rameshwaram", location:"Tamil Nadu", perDay:1400, minDays:2, maxDays:3, crowd:52, transit:3.2,
    months:["Nov","Dec","Jan"], tags:["temple","bridge","beach"], img: img("rameshwaram") },

  { id:106, name:"Bodh Gaya", location:"Bihar", perDay:1000, minDays:2, maxDays:3, crowd:38, transit:3.0,
    months:["Nov","Dec","Jan","Feb"], tags:["buddhist","heritage","quiet"], img: img("bodhgaya") },

  { id:107, name:"Patnitop", location:"Jammu", perDay:1400, minDays:2, maxDays:3, crowd:30, transit:2.8,
    months:["Jan","Feb","Mar"], tags:["snow","hills","cheap"], img: img("patnitop") },

  { id:108, name:"Saputara", location:"Gujarat", perDay:1300, minDays:2, maxDays:3, crowd:37, transit:2.7,
    months:["Jul","Aug","Sep"], tags:["hills","nature","budget"], img: img("saputara") },

  // ================= BUDGET (₹1500–₹2500) =================
  { id:201, name:"Hampi", location:"Karnataka", perDay:1800, minDays:3, maxDays:4, crowd:30, transit:3.7,
    months:["Nov","Dec","Jan","Feb"], tags:["ruins","UNESCO","history"], img: img("hampi") },

  { id:202, name:"Gokarna", location:"Karnataka", perDay:1900, minDays:3, maxDays:5, crowd:36, transit:2.9,
    months:["Nov","Dec","Jan"], tags:["beach","temple","trek"], img: img("gokarna") },

  { id:203, name:"Pondicherry", location:"Puducherry", perDay:2200, minDays:2, maxDays:4, crowd:50, transit:3.8,
    months:["Nov","Dec","Jan"], tags:["french","cafes","beach"], img: img("pondicherry") },

  { id:204, name:"Ooty", location:"Tamil Nadu", perDay:2300, minDays:3, maxDays:5, crowd:58, transit:3.3,
    months:["Apr","May","Jun","Sep"], tags:["tea","train","hills"], img: img("ooty") },

  { id:205, name:"Coorg", location:"Karnataka", perDay:2400, minDays:3, maxDays:5, crowd:46, transit:3.2,
    months:["Oct","Nov","Dec"], tags:["coffee","mist","trek"], img: img("coorg") },

  { id:206, name:"Rishikesh", location:"Uttarakhand", perDay:2000, minDays:3, maxDays:5, crowd:48, transit:3.6,
    months:["Feb","Mar","Sep"], tags:["rafting","ganga","temples"], img: img("rishikesh") },

  { id:207, name:"Mount Abu", location:"Rajasthan", perDay:2200, minDays:2, maxDays:4, crowd:55, transit:3.1,
    months:["Oct","Nov","Dec"], tags:["hills","lake","temple"], img: img("mountabu") },

  { id:208, name:"Hyderabad Budget", location:"Telangana", perDay:2300, minDays:2, maxDays:3, crowd:68, transit:4.0,
    months:["Nov","Dec","Jan"], tags:["food","charminar","budget"], img: img("hyd-budget") },

  // ================= MID RANGE (₹2500–₹4000) =================
  { id:301, name:"Manali", location:"Himachal", perDay:2500, minDays:4, maxDays:7, crowd:55, transit:2.8,
    months:["Mar","Apr","Sep","Oct"], tags:["snow","hills","adventure"], img: img("manali") },

  { id:302, name:"Gangtok", location:"Sikkim", perDay:3200, minDays:4, maxDays:7, crowd:40, transit:3.2,
    months:["Apr","May","Oct"], tags:["monasteries","lake","snow"], img: img("gangtok") },

  { id:303, name:"Munnar", location:"Kerala", perDay:2600, minDays:3, maxDays:5, crowd:44, transit:3.1,
    months:["Dec","Jan","Feb"], tags:["tea","hills","mist"], img: img("munnar") },

  { id:304, name:"Darjeeling", location:"West Bengal", perDay:2800, minDays:3, maxDays:5, crowd:56, transit:3.4,
    months:["Oct","Nov","May"], tags:["tea","train","views"], img: img("darjeeling") },

  { id:305, name:"Jaisalmer Desert", location:"Rajasthan", perDay:3000, minDays:3, maxDays:5, crowd:62, transit:3.3,
    months:["Nov","Dec","Jan"], tags:["desert","camel","fort"], img: img("jaisalmer") },

  { id:306, name:"Rann of Kutch", location:"Gujarat", perDay:2900, minDays:3, maxDays:4, crowd:42, transit:3.0,
    months:["Dec","Jan","Feb"], tags:["salt desert","festival"], img: img("kutch") },

  { id:307, name:"Shimla", location:"Himachal", perDay:2800, minDays:3, maxDays:5, crowd:75, transit:3.7,
    months:["Mar","Apr","Jun"], tags:["mall road","hill station"], img: img("shimla") },

  { id:308, name:"Mahabaleshwar", location:"Maharashtra", perDay:2700, minDays:2, maxDays:4, crowd:52, transit:3.2,
    months:["Dec","Jan","Feb"], tags:["strawberries","hills","viewpoints"], img: img("mahabaleshwar") },

  { id:309, name:"Goa Mid", location:"Goa", perDay:3500, minDays:3, maxDays:6, crowd:78, transit:3.2,
    months:["Nov","Dec","Jan"], tags:["beach","nightlife"], img: img("goa-mid") },

  // ================= PREMIUM (₹4000–₹7000) =================
  { id:401, name:"Leh–Ladakh", location:"Ladakh", perDay:4200, minDays:6, maxDays:9, crowd:35, transit:2.1,
    months:["Jun","Jul","Sep"], tags:["himalayas","roadtrip"], img: img("ladakh") },

  { id:402, name:"Andaman Islands", location:"Andaman & Nicobar", perDay:4500, minDays:5, maxDays:7, crowd:50, transit:2.4,
    months:["Nov","Dec","Jan"], tags:["islands","beaches","diving"], img: img("andaman") },

  { id:403, name:"Spiti Valley", location:"Himachal", perDay:4800, minDays:7, maxDays:10, crowd:28, transit:1.9,
    months:["Jun","Jul","Aug"], tags:["monasteries","high-alt"], img: img("spiti") },

  { id:404, name:"Auli Ski Resort", location:"Uttarakhand", perDay:4800, minDays:3, maxDays:5, crowd:42, transit:2.5,
    months:["Dec","Jan","Feb"], tags:["ski","snow","mountains"], img: img("auli") },

  { id:405, name:"Kaziranga Safari", location:"Assam", perDay:4200, minDays:3, maxDays:4, crowd:34, transit:3.1,
    months:["Dec","Jan","Feb"], tags:["rhino","wildlife"], img: img("kaziranga") },

  // ================= LUXURY (₹7000–₹12000+) =================
  { id:501, name:"Goa Luxury Resort", location:"Goa", perDay:7200, minDays:3, maxDays:5, crowd:78, transit:3.2,
    months:["Nov","Dec","Jan"], tags:["luxury","beach","spa"], img: img("goalux") },

  { id:502, name:"Udaipur Palace Stay", location:"Rajasthan", perDay:8500, minDays:2, maxDays:4, crowd:52, transit:4.0,
    months:["Nov","Dec","Jan"], tags:["palace","lake","heritage"], img: img("udaipurlux") },

  { id:503, name:"Gulmarg Ski Luxury", location:"Kashmir", perDay:7500, minDays:3, maxDays:5, crowd:48, transit:2.6,
    months:["Dec","Jan","Feb"], tags:["ski","snow","gondola"], img: img("gulmarglux") },

  { id:504, name:"Kumarakom Backwater Luxury", location:"Kerala", perDay:7800, minDays:3, maxDays:5, crowd:40, transit:3.4,
    months:["Nov","Dec","Jan"], tags:["resort","backwater"], img: img("kumarakomlux") },

  { id:505, name:"Taj Falaknuma Palace", location:"Hyderabad", perDay:12000, minDays:2, maxDays:3, crowd:70, transit:4.5,
    months:["Nov","Dec","Jan"], tags:["royal","luxury","heritage"], img: img("falaknuma") },

  // ================= METRO CITIES =================
  { id:601, name:"Mumbai Seafronts", location:"Maharashtra", perDay:3000, minDays:2, maxDays:3, crowd:85, transit:4.6,
    months:["Nov","Dec","Jan"], tags:["city","food","beach"], img: img("mumbai") },

  { id:602, name:"Delhi Heritage", location:"Delhi", perDay:2700, minDays:2, maxDays:3, crowd:82, transit:4.5,
    months:["Nov","Dec","Jan"], tags:["monuments","museums"], img: img("delhi") },

  { id:603, name:"Bangalore Cafés", location:"Karnataka", perDay:2800, minDays:2, maxDays:3, crowd:75, transit:4.3,
    months:["Nov","Dec","Jan"], tags:["cafes","gardens","tech"], img: img("bangalore") },

  { id:604, name:"Hyderabad Culture", location:"Telangana", perDay:2600, minDays:2, maxDays:3, crowd:68, transit:4.1,
    months:["Nov","Dec","Jan"], tags:["food","charminar","city"], img: img("hyderabad") },

  // ================= NE INDIA SPECIAL =================
  { id:701, name:"Tawang", location:"Arunachal Pradesh", perDay:2800, minDays:5, maxDays:7, crowd:22, transit:1.7,
    months:["Mar","Apr","Oct"], tags:["monastery","snow","hills"], img: img("tawang") },

  { id:702, name:"Meghalaya Waterfalls Loop", location:"Meghalaya", perDay:2500, minDays:4, maxDays:6, crowd:25, transit:2.2,
    months:["Sep","Oct","Nov"], tags:["waterfalls","living root","nature"], img: img("meghalaya") },

  { id:703, name:"Aizawl", location:"Mizoram", perDay:2600, minDays:3, maxDays:5, crowd:18, transit:2.0,
    months:["Oct","Nov","Mar"], tags:["hills","culture","food"], img: img("aizawl") },

  // ================= TREKKING DESTINATIONS =================
  { id:801, name:"Kedarkantha Trek", location:"Uttarakhand", perDay:1600, minDays:4, maxDays:6, crowd:48, transit:2.0,
    months:["Dec","Jan","Feb"], tags:["snow trek","mountains"], img: img("kedarkantha") },

  { id:802, name:"Hampta Pass Trek", location:"Himachal", perDay:2200, minDays:4, maxDays:6, crowd:50, transit:2.0,
    months:["Jun","Jul","Aug"], tags:["trek","adventure","snow"], img: img("hampta") },

  { id:803, name:"Valley of Flowers", location:"Uttarakhand", perDay:2000, minDays:4, maxDays:6, crowd:38, transit:2.4,
    months:["Jul","Aug","Sep"], tags:["flowers","trek","nature"], img: img("vof") },

  { id:804, name:"Sandakphu Trek", location:"West Bengal", perDay:2400, minDays:5, maxDays:7, crowd:30, transit:2.2,
    months:["Oct","Nov"], tags:["trek","snow peaks","views"], img: img("sandakphu") },

  // ================= BEACHES EXTRA =================
  { id:901, name:"Varkala Cliff", location:"Kerala", perDay:3200, minDays:3, maxDays:5, crowd:40, transit:3.5,
    months:["Nov","Dec","Jan"], tags:["cliff beach","cafes","sunsets"], img: img("varkala") },

  { id:902, name:"Karwar Beach", location:"Karnataka", perDay:2100, minDays:2, maxDays:3, crowd:20, transit:3.0,
    months:["Dec","Jan","Feb"], tags:["clean beach","war museum"], img: img("karwar") },

  { id:903, name:"Gopalpur-on-Sea", location:"Odisha", perDay:2500, minDays:2, maxDays:3, crowd:25, transit:2.7,
    months:["Nov","Dec","Jan"], tags:["quiet beach","fishing"], img: img("gopalpur") },

  // ================= WILDLIFE EXTRA =================
  { id:1001, name:"Kanha National Park", location:"Madhya Pradesh", perDay:3600, minDays:3, maxDays:4, crowd:38, transit:3.0,
    months:["Dec","Jan","Feb"], tags:["tiger","safari","forest"], img: img("kanha") },

  { id:1002, name:"Sasan Gir", location:"Gujarat", perDay:3200, minDays:2, maxDays:3, crowd:32, transit:3.0,
    months:["Dec","Jan","Feb"], tags:["lions","safari"], img: img("gir-lions") },

  // ================= SPIRITUAL DESTINATIONS =================
  { id:1101, name:"Shirdi", location:"Maharashtra", perDay:1800, minDays:2, maxDays:2, crowd:85, transit:4.0,
    months:["Dec","Jan","Feb"], tags:["temple","saibaba"], img: img("shirdi") },

  { id:1102, name:"Dwarka", location:"Gujarat", perDay:2000, minDays:2, maxDays:3, crowd:70, transit:3.5,
    months:["Nov","Dec","Jan"], tags:["temple","beach","heritage"], img: img("dwarka") },

  { id:1103, name:"Haridwar", location:"Uttarakhand", perDay:1800, minDays:2, maxDays:3, crowd:80, transit:4.0,
    months:["Nov","Dec","Jan"], tags:["ganga","aartis","ghats"], img: img("haridwar") }
];

// --------------- HELPERS -----------------
const fmtINR = n => `₹${Math.round(n).toLocaleString('en-IN')}`;
const clamp = (v,min,max) => Math.max(min, Math.min(max, v));

function crowdLabel(c){
  if (c <= 40) return {text:'Quiet', cls:'crowd-low'};
  if (c <= 70) return {text:'Balanced', cls:'crowd-mid'};
  return {text:'Lively', cls:'crowd-high'};
}

function matchesCrowd(pref, c){
  if (pref==='any') return true;
  if (pref==='quiet') return c<=40;
  if (pref==='balanced') return c>40 && c<=70;
  if (pref==='lively') return c>=71;
  return true;
}

function matchesTransit(pref, t){
  if (pref==='any') return true;
  if (pref==='good') return t>=3;
  if (pref==='excellent') return t>=4;
  return true;
}

function monthOptions(){
  const ALL = new Set();
  PLACES.forEach(p=>p.months.forEach(m=>ALL.add(m)));
  return Array.from(ALL);
}

// Composite score (0-100)
function scorePlace(place, filters){
  const {budget, days, crowdPref, transitPref} = filters;
  const est = place.perDay * days;

  const budgetDiff = Math.max(0, est - budget);
  const budgetScore = clamp(100 - (budgetDiff / Math.max(20000, budget) * 100), 0, 100);

  let durScore;
  if (days >= place.minDays && days <= place.maxDays) durScore = 100;
  else {
    const dist = days < place.minDays ? (place.minDays - days) : (days - place.maxDays);
    durScore = clamp(100 - dist * 20, 0, 100);
  }

  let crowdScore = 100;
  if (crowdPref !== 'any'){
    const ok = matchesCrowd(crowdPref, place.crowd);
    const target = crowdPref==='quiet'?20: crowdPref==='balanced'?55:85;
    const diff = Math.abs(place.crowd - target);
    crowdScore = ok ? clamp(100 - diff, 0, 100) : clamp(80 - diff*1.2, 0, 100);
  }

  let transitScore = 100 * (place.transit/5);
  if (transitPref==='good') transitScore = place.transit>=3 ? transitScore : transitScore*0.6;
  if (transitPref==='excellent') transitScore = place.transit>=4 ? transitScore : transitScore*0.5;

  const score = 0.35*budgetScore + 0.3*durScore + 0.2*crowdScore + 0.15*transitScore;
  return Math.round(score);
}

// ----------------- STATE ------------------
const state = {
  budget: 50000,
  days: 5,
  crowdPref: 'any',
  transitPref: 'any',
  month: 'any',
  search: '',
  sort: 'best'
};

// Load saved state
const SAVED = JSON.parse(localStorage.getItem('trippick_filters')||'null');
if (SAVED) Object.assign(state, SAVED);

// ----------------- UI BIND ----------------
const els = {
  fBudget: document.getElementById('fBudget'),
  fBudgetVal: document.getElementById('fBudgetVal'),
  fDays: document.getElementById('fDays'),
  fDaysVal: document.getElementById('fDaysVal'),
  fCrowd: document.getElementById('fCrowd'),
  fTransit: document.getElementById('fTransit'),
  fMonth: document.getElementById('fMonth'),
  fSearch: document.getElementById('fSearch'),
  fSort: document.getElementById('fSort'),
  fReset: document.getElementById('fReset'),
  qsBudget: document.getElementById('qsBudget'),
  qsDays: document.getElementById('qsDays'),
  qsCrowd: document.getElementById('qsCrowd'),
  qsFind: document.getElementById('qsFind'),
  resultCount: document.getElementById('resultCount'),
  cards: document.getElementById('cards'),
  tpl: document.getElementById('tplCard'),
  btnShare: document.getElementById('btnShare'),
  btnDownload: document.getElementById('btnDownload')
};

// Build month options
monthOptions().sort((a,b)=>{
  const m = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return m.indexOf(a)-m.indexOf(b);
}).forEach(m=>{
  const o = document.createElement('option'); o.value=m; o.textContent=m; els.fMonth.appendChild(o);
});

// Init controls with state
function syncControls(){
  els.fBudget.value = state.budget; els.fBudgetVal.textContent = fmtINR(state.budget);
  els.fDays.value = state.days; els.fDaysVal.textContent = state.days;
  els.fCrowd.value = state.crowdPref; els.fTransit.value = state.transitPref;
  els.fMonth.value = state.month; els.fSearch.value = state.search; els.fSort.value = state.sort;
}
syncControls();

// --------------- RENDERING ---------------
function render(){
  const filtered = PLACES.filter(p=>{
    const est = p.perDay * state.days;
    const inBudget = est <= state.budget * 1.15; // tolerance
    const durationOk = state.days <= p.maxDays + 2; // small extension
    const crowdOk = matchesCrowd(state.crowdPref, p.crowd);
    const transitOk = matchesTransit(state.transitPref, p.transit);
    const monthOk = state.month==='any' ? true : p.months.includes(state.month);
    const s = (p.name+" "+p.location+" "+p.tags.join(" ")).toLowerCase();
    const searchOk = !state.search ? true : s.includes(state.search.toLowerCase());
    return inBudget && durationOk && crowdOk && transitOk && monthOk && searchOk;
  }).map(p=>({
    ...p,
    score: scorePlace(p, state),
    tripCost: Math.round(p.perDay*state.days)
  }));

  // Sort
  filtered.sort((a,b)=>{
    switch(state.sort){
      case 'budgetLow': return a.tripCost - b.tripCost;
      case 'budgetHigh': return b.tripCost - a.tripCost;
      case 'crowdLow': return a.crowd - b.crowd;
      case 'transitHigh': return b.transit - a.transit;
      default: return b.score - a.score; // best match
    }
  });

  // Render cards
  els.cards.innerHTML = '';
  filtered.forEach(p=>{
    const node = els.tpl.content.cloneNode(true);
    node.querySelector('img').src = p.img;
    node.querySelector('img').alt = p.name;
    node.querySelector('.name').textContent = p.name;
    node.querySelector('.location').textContent = p.location;
    node.querySelector('.perDay').textContent = fmtINR(p.perDay);
    node.querySelector('.transit').textContent = p.transit.toFixed(1);
    node.querySelector('.months').textContent = p.months.join(', ');
    node.querySelector('.tags').textContent = p.tags.map(t=>`#${t}`).join(' ');
    node.querySelector('.tripCost').textContent = fmtINR(p.tripCost);
    node.querySelector('.score').textContent = p.score;

    const c = crowdLabel(p.crowd);
    const badge = node.querySelector('.crowdBadge');
    badge.textContent = `${c.text}`;
    badge.classList.add('text-bg-light');
    badge.insertAdjacentHTML('afterbegin', `<span class="crowd-dot ${c.cls}"></span>`);

    node.querySelector('.btnCopy').addEventListener('click', ()=>{
      const txt = `${p.name} — ${p.location}
Budget/day: ${fmtINR(p.perDay)}
Trip est (${state.days}d): ${fmtINR(p.tripCost)}
Crowd: ${p.crowd} (${c.text})
Transit: ${p.transit}/5
Tags: ${p.tags.join(', ')}
Best months: ${p.months.join(', ')}`;
      navigator.clipboard.writeText(txt).then(()=>{ toast(`Copied details for ${p.name}`); });
    });

    node.querySelector('.btnItinerary').addEventListener('click', ()=>{ quickItinerary(p); });

    els.cards.appendChild(node);
  });

  els.resultCount.textContent = filtered.length;
  localStorage.setItem('trippick_filters', JSON.stringify(state));
  return filtered;
}

// ---------------- EVENTS -----------------
const debounce = (fn, ms=200)=>{ let t; return (...args)=>{ clearTimeout(t); t=setTimeout(()=>fn(...args), ms); }};

els.fBudget.addEventListener('input', e=>{ state.budget = +e.target.value; els.fBudgetVal.textContent = fmtINR(state.budget); render(); });
els.fDays.addEventListener('input', e=>{ state.days = +e.target.value; els.fDaysVal.textContent = state.days; render(); });
els.fCrowd.addEventListener('change', e=>{ state.crowdPref = e.target.value; render(); });
els.fTransit.addEventListener('change', e=>{ state.transitPref = e.target.value; render(); });
els.fMonth.addEventListener('change', e=>{ state.month = e.target.value; render(); });
els.fSearch.addEventListener('input', debounce(e=>{ state.search = e.target.value; render(); }, 250));
els.fSort.addEventListener('change', e=>{ state.sort = e.target.value; render(); });

els.fReset.addEventListener('click', ()=>{
  Object.assign(state, {budget:50000, days:5, crowdPref:'any', transitPref:'any', month:'any', search:'', sort:'best'});
  syncControls(); render();
  toast('Filters reset');
});

els.qsFind.addEventListener('click', ()=>{
  if (els.qsBudget.value) state.budget = +els.qsBudget.value;
  if (els.qsDays.value) state.days = +els.qsDays.value;
  state.crowdPref = els.qsCrowd.value;
  syncControls();
  render();
  document.getElementById('results').scrollIntoView({behavior:'smooth'});
});

els.btnShare.addEventListener('click', ()=>{
  const params = new URLSearchParams(state).toString();
  const url = `${location.origin}${location.pathname}?${params}`;
  navigator.clipboard.writeText(url).then(()=>toast('Shareable link copied'));
  history.replaceState(null,'',`?${params}`);
});

els.btnDownload.addEventListener('click', (e)=>{
  e.preventDefault();
  const data = render();
  const rows = [
    ['Name','Location','PerDayINR','MinDays','MaxDays','Crowd','Transit','BestMonths','Tags','TripCostINR','Score'],
    ...data.map(p=>[p.name,p.location,p.perDay,p.minDays,p.maxDays,p.crowd,p.transit,p.months.join(' '),p.tags.join(' '),p.tripCost,p.score])
  ];
  const csv = rows.map(r=>r.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'trippick_suggestions.csv';
  a.click();
});

// URL → state
(function loadFromURL(){
  const sp = new URLSearchParams(location.search);
  if (sp.size){
    ['budget','days','crowdPref','transitPref','month','search','sort'].forEach(k=>{
      if (sp.has(k)) state[k] = isNaN(+sp.get(k)) ? sp.get(k) : +sp.get(k);
    });
    syncControls();
  }
})();

// Toast util
function toast(msg){
  const el = document.createElement('div');
  el.className = 'toast align-items-center text-white bg-dark border-0 position-fixed bottom-0 end-0 m-3';
  el.role = 'alert'; el.ariaLive = 'assertive'; el.ariaAtomic = 'true';
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
  document.body.appendChild(el);
  const t = new bootstrap.Toast(el, {delay: 2000});
  t.show();
  el.addEventListener('hidden.bs.toast', ()=> el.remove());
}

// Quick Itinerary
function quickItinerary(p){
  const d = state.days;
  const lines = [
    `Itinerary for ${p.name} (${d} days)`,
    `Day 1: Arrival, local walk, signature food.`,
    `Day 2: Top highlights & photo spots.`,
    `Day 3: Hidden gems / neighborhood markets.`,
    d>=4?`Day 4: Flexible day trip or rest.`:null,
    d>=5?`Day 5: Iconic sunrise/sunset points.`:null,
    d>=6?`Day 6: Adventure/unique activity.`:null,
    d>=7?`Day 7: Slow travel, pack, depart.`:null,
    `Budget tip: Aim for ${fmtINR(p.perDay)} per day; current est for ${d}d is ${fmtINR(p.perDay*d)}.`
  ].filter(Boolean).join('\n');
  navigator.clipboard.writeText(lines).then(()=> toast('Basic itinerary copied to clipboard'));
}

// Kickoff
render();
