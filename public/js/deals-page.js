// Impact tracking link + deep-link param (u). subId1 lets you see Facebook sales in Impact reports.
var BASE="https://snapmaker.sjv.io/0GZm4Y", SUB="fb_sale";
var P={
 u1:{n:"Snapmaker U1 3D Printer",t:"BEST SELLER",pr:"From $699",was:"$999",
  f:["4 toolheads, swap in seconds","Multicolor with very little waste","Fast, beginner friendly"],w:"Best for: first multicolor printer",u:"https://us.snapmaker.com/products/snapmaker-u1-3d-printer"},
 cover:{n:"Top Cover for Snapmaker U1",pr:"$149",was:"$249",
  f:["Full enclosure for stable prints","HEPA and carbon filtration","Less dust, less noise"],w:"Best for: U1 owners",u:"https://us.snapmaker.com/products/top-cover-for-snapmaker-u1"},
 artisan:{n:"Snapmaker Artisan 3-in-1",pr:"From $1,799",was:"$2,999",
  f:["3D print, laser engrave, CNC carve","400 x 400 x 400 mm work area","One machine for a workshop"],w:"Best for: makers who sell products",u:"https://us.snapmaker.com/products/snapmaker-artisan-3-in-1-3d-printer"},
 speed:{n:"SnapSpeed PLA Filament (RFID)",pr:"From $22.99",
  f:["Made for high-speed printing","RFID auto-recognition","1 kg spool"],w:"Best for: fast everyday prints",u:"https://us.snapmaker.com/products/snapspeed-pla-filament"},
 matte:{n:"Matte PLA Filament (RFID)",pr:"From $22.99",
  f:["Smooth matte finish","RFID auto-recognition","1 kg spool"],w:"Best for: display pieces",u:"https://us.snapmaker.com/products/matte-pla-filament"},
 dryer:{n:"SnapDryer by Polymaker",pr:"From $28.49",was:"$29.99",
  f:["Keeps filament dry","Fewer stringy, brittle prints","Low cost, big impact"],w:"Best for: anyone printing PETG or nylon",u:"https://us.snapmaker.com/products/snapdryer-by-polymaker"}
};
function link(k){return BASE+"?subId1="+SUB+"_"+k+"&u="+encodeURIComponent(P[k].u)}
var g=document.getElementById("grid");
Object.keys(P).forEach(function(k){var p=P[k];
 g.insertAdjacentHTML("beforeend",'<div class="card'+(p.t?' top':'')+'">'+(p.t?'<span class="tag">'+p.t+'</span>':'')+
 '<h3>'+p.n+'</h3><div class="price">'+p.pr+(p.was?'<s>'+p.was+'</s>':'')+'</div><p class="for">'+p.w+'</p><ul>'+
 p.f.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul><a class="btn" rel="sponsored noopener" target="_blank" href="'+link(k)+'">See current price →</a></div>')});
document.querySelectorAll("[data-p]").forEach(function(a){a.href=link(a.dataset.p);a.rel="sponsored noopener";a.target="_blank"});
