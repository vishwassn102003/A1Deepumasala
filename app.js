const P=[
 ["garam-masala","Garam Masala","ಗರಂ ಮಸಾಲೆ","Warm, rich flavour for curries, pulao and gravies.","Spice blends"],
 ["coriander","Coriander Powder","ಧನಿಯ ಪುಡಿ","An everyday base for curries and gravies.","Pure powders"],
 ["turmeric","Turmeric Powder","ಅರಿಶಿನ ಪುಡಿ","Golden colour for dals, curries and more.","Pure powders"],
 ["chilli","Chilli Powder","ಮೆಣಸಿನಕಾಯಿ ಪುಡಿ","Heat and red colour for any dish.","Pure powders"],
 ["sambar","Sambar Powder","ಸಾಂಬಾರ್ ಪುಡಿ","For a fragrant, home-style sambar.","Spice blends"],
 ["chicken-kabab","Chicken Kabab Powder","ಚಿಕನ್ ಕಬಾಬ್ ಪೌಡರ್","Marinate and fry for crisp, spicy kababs.","Non-veg specials"],
 ["chicken-masala","Chicken Masala & Fry","ಚಿಕನ್ ಮಸಾಲ ಮತ್ತು ಫ್ರೈ","For chicken curry and chicken fry.","Non-veg specials"],
 ["mutton-masala","Mutton Masala & Fry","ಮಟನ್ ಮಸಾಲ ಮತ್ತು ಫ್ರೈ","For mutton curry and mutton fry.","Non-veg specials"]
].map(([id,name,kn,use,cat])=>({id,name,kn,use,cat}));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const src=id=>(window.IMG&&IMG[id])||`img/${id}.webp`;
const wa=t=>`https://wa.me/${SHOP.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(t)}`;

$$("[data-wa]").forEach(a=>{a.href=wa(a.dataset.wa);a.target="_blank";a.rel="noopener"});
$("#fan").innerHTML=["sambar","chilli","garam-masala"].map(id=>`<img src="${src(id)}" alt="">`).join("");
const card=p=>`<article class="card" data-id="${p.id}" data-cat="${p.cat}"><span class="stage"><img src="${src(p.id)}" alt="${p.name} pack" loading="lazy"></span><div class="txt"><h3>${p.name}</h3><span class="kn" lang="kn">${p.kn}</span><p class="s">${SHOP.sizes.join(" · ")}<br>ISO 9001:2015</p><button class="btn red">Buy now</button></div></article>`;
$$("[data-list]").forEach(g=>{const l=g.dataset.list;g.innerHTML=(l==="all"?P:l.split(",").map(i=>P.find(p=>p.id===i))).map(card).join("")});

const chips=(el,list,pick)=>{el.innerHTML=list.map((t,i)=>`<button type="button" aria-pressed="${!i}">${t}</button>`).join("");
  el.onclick=e=>{const b=e.target.closest("button");if(!b)return;[...el.children].forEach(c=>c.setAttribute("aria-pressed",c===b));pick(b.textContent)}};
chips($("#chips"),["All",...new Set(P.map(p=>p.cat))],c=>$$("#products .card").forEach(k=>k.hidden=c!=="All"&&k.dataset.cat!==c));
const st=document.createElement("style");st.textContent=".card[hidden]{display:none}";document.head.append(st);

let cur,size,qty;
function link(){$("#q").textContent=qty;
  $("#go").href=wa(`Hello A1 Deepu Masala, I am interested in buying this product:\n\nProduct: ${cur.name}\nPack size: ${size}\nQuantity: ${qty}\n\nPlease share the price and delivery details.`)}
document.addEventListener("click",e=>{const c=e.target.closest(".card");if(!c)return;
  cur=P.find(p=>p.id===c.dataset.id);size=SHOP.sizes[0];qty=1;
  $("#bImg").src=src(cur.id);$("#bImg").alt=cur.name;$("#bName").textContent=cur.name;$("#bKn").textContent=cur.kn;$("#bUse").textContent=cur.use;
  chips($("#sizes"),SHOP.sizes,s=>{size=s;link()});link();$("#buy").showModal()});
$("#minus").onclick=()=>{qty=Math.max(1,qty-1);link()};
$("#plus").onclick=()=>{qty=Math.min(99,qty+1);link()};
$(".x").onclick=()=>$("#buy").close();
$("#buy").onclick=e=>{if(e.target===$("#buy"))$("#buy").close()};

$("#review").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
  const text=f.text.trim(), m=$("#rvMsg");
  const ok=()=>m.textContent="Your review is copied. On the Google page, tap the stars, paste your review in the box, then tap Post. You will need to sign in to Google.";
  const no=()=>{m.textContent="Could not copy. Please select and copy your review above, then paste it on the Google page.";};
  try{navigator.clipboard.writeText(text).then(ok,no)}catch(x){no()}
  const l=document.createElement("a");l.href=SHOP.reviewLink||SHOP.reviewsLink;l.target="_blank";l.rel="noopener";document.body.append(l);l.click();l.remove()};

const out=a=>{a.target="_blank";a.rel="noopener"};
$$("[data-address]").forEach(e=>e.textContent=SHOP.address);
$$("[data-map]").forEach(a=>{a.href=SHOP.map;out(a)});
$$("[data-tel]").forEach(a=>{a.textContent=SHOP.phone;a.href="tel:"+SHOP.phone.replace(/\s/g,"")});
$$("[data-call]").forEach(a=>a.href="tel:"+SHOP.phone.replace(/\s/g,""));
$("#gLink").href=SHOP.reviewsLink;out($("#gLink"));
SHOP.reviews.forEach(r=>{const d=document.createElement("blockquote");d.innerHTML="<b></b><p></p><span></span>";
  d.children[0].textContent="★".repeat(r.stars);d.children[1].textContent=r.text;d.children[2].textContent=r.name+" · Google review";$("#gReviews").append(d)});
$$("[data-num]").forEach(e=>e.textContent="+"+SHOP.whatsapp.replace(/^(91)(\d{5})(\d{5})$/,"$1 $2 $3"));
if(SHOP.fssai)$("#fssai").textContent="FSSAI Lic. No. "+SHOP.fssai;

function route(){const id=location.hash.slice(1)||"home";const page=$$(".page").find(p=>p.id===id)||$("#home");
  $$(".page").forEach(p=>p.classList.toggle("show",page.id==="home"||p===page));
  $$("nav a").forEach(a=>a.classList.toggle("on",a.hash==="#"+page.id));
  if($("#buy").open)$("#buy").close();scrollTo({top:0,behavior:"instant"})}
addEventListener("hashchange",route);route();
