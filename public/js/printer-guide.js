/* Affiliate links (Impact and Awin). Empty value = falls back to PLAIN below.
   Add the others when those programs approve you. Do not cloak or hide these in an iframe. */
const LINKS = {
  snapmaker: "https://snapmaker.sjv.io/c/6833997/1346054/16240",
  flashforge: "https://flashforge.sjv.io/c/6833997/3092803/38200",
  heygears:  "https://heygears.pxf.io/c/6833997/3929807/53995",
  polymaker: "https://polymaker.sjv.io/c/6833997/4053105/58396",
  /* Awin links (Havenotats, publisher 2782134) */
  creality: "https://www.awin1.com/cread.php?awinmid=97013&awinaffid=2782134&ued=https%3A%2F%2Fstore.creality.com%2F",
  anycubic: "https://www.awin1.com/cread.php?awinmid=69360&awinaffid=2782134&ued=https%3A%2F%2Fstore.anycubic.com%2F",
  elegoo:   "https://www.awin1.com/cread.php?awinmid=61127&awinaffid=2782134&ued=https%3A%2F%2Fwww.elegoo.com%2F",
  laserpecker: "https://www.awin1.com/cread.php?awinmid=59557&awinaffid=2782134&ued=https%3A%2F%2Fwww.laserpecker.net%2F",
  dmakerpro: "https://www.awin1.com/cread.php?awinmid=48247&awinaffid=2782134",
  einstar: "https://www.awin1.com/cread.php?awinmid=105805&awinaffid=2782134",
  /* xTool via Impact, same tracking link the review pages already use */
  xtool: "https://xtool.pxf.io/c/6833997/1830359/21846",
  bambu: ""
};
const REVIEWS = "https://buildnreview.com/en/";
/* Plain (non-tracked) official pages, used only until an affiliate link exists.
   When you get a link for a brand, put it in LINKS above and it replaces this automatically. */
const PLAIN = { bambu: "https://bambulab.com/" };

const BRANDS = [
  {id:"snapmaker", name:"Snapmaker", tag:"3-in-1 machines", feat:true, badge:"Our top pick for makers", blurb:"Known for machines that combine 3D printing with laser engraving and CNC carving.", pts:["One machine for several crafts","Larger footprint than a single-purpose printer"]},
  {id:"xtool", name:"xTool", tag:"Laser engravers and cutters", blurb:"Desktop laser machines for engraving and cutting wood, acrylic, leather and more.", pts:["Diode, CO2 and fiber models","Check ventilation and laser safety needs"]},
  {id:"flashforge", name:"Flashforge", tag:"Filament and resin", blurb:"Long-running maker of filament and resin printers for home and classroom use.", pts:["Established brand since 2011","Compare models by build volume and enclosure"]},
  {id:"heygears", name:"HeyGears", tag:"Resin workflow", blurb:"A resin printing ecosystem that includes washing and curing accessories.", pts:["For fine detail and miniatures","Plan space for post-processing"]},
  {id:"polymaker", name:"Polymaker", tag:"Filament", blurb:"Filaments for creative projects and functional parts.", pts:["Pick filament to match your printer","Not a printer, but it affects print quality"]},
  {id:"laserpecker", name:"LaserPecker", tag:"Laser engravers", blurb:"Portable laser engraving machines for DIY and creative projects.", pts:["Add engraving to your maker toolkit","Check the model's work area and safety needs"]},
  {id:"dmakerpro", name:"3DMakerpro", tag:"3D scanners", blurb:"Handheld and desktop 3D scanners for capturing real objects to print or edit.", pts:["Scan parts and figures, then print copies","Compare scan range and accuracy by model"]},
  {id:"einstar", name:"EINSTAR", tag:"Handheld 3D scanners", blurb:"Handheld 3D scanners from SHINING 3D for turning real objects into editable 3D models.", pts:["For reverse engineering and custom parts","Check your computer meets the scanner's requirements"]},
  {id:"bambu", name:"Bambu Lab", tag:"Desktop filament", blurb:"Consumer desktop 3D printers aimed at fast, low-fuss printing.", pts:["Popular with beginners who want minimal setup","Check which store region you buy from"]},
  {id:"creality", name:"Creality", tag:"Wide range", blurb:"Large catalog from entry-level Ender models to enclosed K-series printers.", pts:["Many price points","Big community and lots of tutorials"]},
  {id:"anycubic", name:"Anycubic", tag:"Filament and resin", blurb:"Offers both filament and resin printers across several budgets.", pts:["Choose by material type first","Compare current promotions on the official store"]},
  {id:"elegoo", name:"ELEGOO", tag:"Filament, resin, kits", blurb:"Consumer 3D printers plus learning kits, with a focus on value.", pts:["Good starting point for hobbyists","Resin models need ventilation and gloves"]}
];

const grid = document.getElementById('brandGrid');
/* brands with an active link first */
BRANDS.sort((a,b)=>(!!LINKS[b.id])-(!!LINKS[a.id]));
BRANDS.forEach(b=>{
  const url = LINKS[b.id] || PLAIN[b.id];   /* tracking link if we have one, else the maker's own page */
  const tracked = !!LINKS[b.id];
  const el = document.createElement('div'); el.className='card'+(b.feat?' feat':'');
  el.innerHTML = (b.badge?'<span class="badge">'+b.badge+'</span>':'')+
    '<span class="tag">'+b.tag+'</span><h3>'+b.name+'</h3><p>'+b.blurb+'</p><ul>'+b.pts.map(p=>'<li>'+p+'</li>').join('')+'</ul>'+
    '<div class="cta">'+(url?'<a class="btn sm" href="'+url+'" target="_blank" rel="'+(tracked?'sponsored ':'')+'noopener">Check current price</a>':'')+
    '<a class="btn sm ghost" href="'+REVIEWS+'">Read reviews</a></div>';
  grid.appendChild(el);
});

document.getElementById('go')?.addEventListener('click',()=>{
  const v = n => (document.querySelector('input[name="'+n+'"]:checked')||{}).value;
  const use=v('use'), skill=v('skill'), multi=v('multi'), out=document.getElementById('result');
  out.style.display='block';
  if(!use||!skill||!multi){ out.innerHTML='<p style="margin:0">Please answer all three questions.</p>'; return; }
  let type, why;
  if(multi==='yes'){ type='A 3-in-1 machine (print + laser + CNC)'; why='You want more than one craft from one machine.'; }
  else if(use==='mini'){ type='A resin (MSLA) printer'; why='Resin gives the finest detail for small models. Plan for ventilation and cleanup.'; }
  else if(use==='toys'){ type='A multi-color enclosed filament printer'; why='Good for colorful figures and decor with little tinkering.'; }
  else if(use==='biz'){ type='A fast enclosed filament printer'; why='Reliability and speed matter more than tinkering if you sell what you print.'; }
  else { type = skill==='high' ? 'A sturdy filament printer you can tune' : 'An enclosed filament printer with automatic calibration'; why='Functional parts need dimensional accuracy and the right filament.'; }
  out.innerHTML='<strong class="t">'+type+'</strong><p>'+why+'</p><a class="btn sm" href="#brands">See brands that make this</a> <a class="btn sm ghost" style="color:#fff" href="#quiz">Retake</a>';
  out.scrollIntoView({behavior:'smooth',block:'center'});
});

const err = new URLSearchParams(location.search).get('signup');
if (err) {
  const p = document.getElementById('leadError');
  p.textContent = err === 'invalid' ? 'Please enter a valid email address.' : 'Too many tries. Please wait a few minutes.';
  p.hidden = false;
  p.scrollIntoView({block:'center'});
}

document.getElementById('yr').textContent=new Date().getFullYear();

/* Google Ads conversion: fill in both values from Google Ads > Goals > Conversions. */
const ADS_ID = '';      /* 'AW-XXXXXXXXXX' */
const ADS_LABEL = '';   /* conversion label */
if (ADS_ID) {
  const s = document.createElement('script'); s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date()); window.gtag('config', ADS_ID);
  grid.addEventListener('click', e => {
    if (e.target.closest('a[rel~="sponsored"]') && ADS_LABEL) window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_LABEL });
  });
}
