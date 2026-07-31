/* ============================================
   THE ROYAL MAN — main.js
   ============================================ */

document.getElementById('year').textContent = new Date().getFullYear();

/* Safety net: never let the preloader trap a visitor */
setTimeout(()=>{
  const pre = document.getElementById('preloader');
  if(pre && !pre.classList.contains('done')){
    pre.classList.add('done');
    document.body.classList.add('ready');
  }
}, 6000);

/* ---------------- Preloader ---------------- */
(function preloader(){
  const fill = document.getElementById('loaderFill');
  const pct = document.getElementById('loaderPercent');
  const pre = document.getElementById('preloader');
  let val = 0;
  const t = setInterval(()=>{
    val += Math.random()*14 + 4;
    if(val >= 100){ val = 100; clearInterval(t); finish(); }
    fill.style.width = val + '%';
    pct.textContent = Math.floor(val) + '%';
  }, 140);

  function finish(){
    setTimeout(()=>{
      pre.classList.add('done');
      document.body.classList.add('ready');
      runIntro();
      initScrollAnimations();
    }, 450);
  }
})();

/* ---------------- Custom cursor ---------------- */
(function cursor(){
  const cur = document.getElementById('cursor');
  const dot = document.getElementById('cursorDot');
  if(window.matchMedia('(max-width:900px)').matches) return;
  let mx=0,my=0,cx=0,cy=0;
  window.addEventListener('mousemove', e=>{
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx+'px'; dot.style.top = my+'px';
  });
  function loop(){
    cx += (mx-cx)*0.18; cy += (my-cy)*0.18;
    cur.style.left = cx+'px'; cur.style.top = cy+'px';
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a, button, .swatch, .product-card, input, select, label').forEach(el=>{
    el.addEventListener('mouseenter', ()=>cur.classList.add('grow'));
    el.addEventListener('mouseleave', ()=>cur.classList.remove('grow'));
  });
})();

/* ---------------- Magnetic buttons ---------------- */
(function magnetic(){
  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.18}px, ${y*0.35}px)`;
    });
    btn.addEventListener('mouseleave', ()=> btn.style.transform = 'translate(0,0)');
  });
})();

/* ---------------- Lenis smooth scroll ---------------- */
let lenis;
try{
  lenis = new Lenis({ lerp:0.09, smoothWheel:true });
  function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  if(window.ScrollTrigger){
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time)=>{ lenis.raf(time*1000); });
    gsap.ticker.lagSmoothing(0);
  }
}catch(e){ /* Lenis unavailable, native scroll still works */ }

/* ---------------- Header scroll state ---------------- */
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', ()=>{
  header.classList.toggle('scrolled', window.scrollY > 40);
});

/* ---------------- Hero intro timeline ---------------- */
function runIntro(){
  if(!window.gsap) return;
  const tl = gsap.timeline({ defaults:{ ease:'power3.out' } });
  tl.to('.hero-title .mask', { y:'0%', duration:1.1, stagger:0.12 })
    .to('.hero .reveal', { opacity:1, y:0, duration:.9, stagger:0.1 }, '-=0.7')
    .from('#mannequinStage', { opacity:0, scale:.92, duration:1.2 }, '-=1.1');
}

/* ---------------- Scroll reveal (fallback + GSAP) ---------------- */
function initScrollAnimations(){
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold:0.15 });
  revealEls.forEach(el=> io.observe(el));

  const pieceIO = new IntersectionObserver((entries)=>{
    entries.forEach((entry,i)=>{
      if(entry.isIntersecting){
        setTimeout(()=> entry.target.classList.add('in'), i*90);
        pieceIO.unobserve(entry.target);
      }
    });
  }, { threshold:0.2 });
  document.querySelectorAll('.reveal-piece').forEach(el=> pieceIO.observe(el));

  if(window.gsap && window.ScrollTrigger){
    gsap.registerPlugin(ScrollTrigger);

    // Timeline fill
    gsap.to('#timelineFill', {
      width:'100%', ease:'none',
      scrollTrigger:{ trigger:'.craft-section', start:'top 70%', end:'bottom 60%', scrub:1 }
    });

    // Fabric horizontal pinned scroll
    const track = document.getElementById('fabricTrack');
    const pin = document.getElementById('fabricPin');
    if(track && pin){
      const setDistance = ()=> Math.max(0, track.scrollWidth - window.innerWidth + 64);
      gsap.to(track, {
        x: ()=> -setDistance(),
        ease:'none',
        scrollTrigger:{
          trigger: pin, start:'top top', end: ()=> '+=' + (setDistance()+window.innerHeight),
          scrub:1, pin:true, invalidateOnRefresh:true
        }
      });
    }

    // Subtle parallax on hero visual
    gsap.to('#mannequinStage', {
      y:-40, ease:'none',
      scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:true }
    });

    ScrollTrigger.refresh();
  }
}

/* ---------------- Suit anatomy hotspots ---------------- */
(function anatomy(){
  const hots = document.querySelectorAll('.hot');
  const labels = document.querySelectorAll('.anatomy-label');
  function setActive(key){
    hots.forEach(h=> h.classList.toggle('active', h.dataset.key===key));
    labels.forEach(l=> l.classList.toggle('active', l.dataset.key===key));
  }
  hots.forEach(h=>{
    h.addEventListener('mouseenter', ()=> setActive(h.dataset.key));
    h.addEventListener('click', ()=> setActive(h.dataset.key));
  });
  labels.forEach(l=>{
    l.addEventListener('mouseenter', ()=> setActive(l.dataset.key));
  });
  if(labels[0]) labels[0].classList.add('active');
  if(hots[0]) hots[0].classList.add('active');
})();

/* ---------------- Hero look carousel (cosmetic) ---------------- */
(function heroCarousel(){
  const looks = [
    { jacket:'#26314a', lapel:'#1e2740', label:'01' },
    { jacket:'#3B2B22', lapel:'#2b1f18', label:'02' },
    { jacket:'#1f1f1f', lapel:'#141414', label:'03' }
  ];
  let idx = 0;
  const jacketBody = document.getElementById('jacketBody');
  const lapelL = document.getElementById('lapelL');
  const lapelR = document.getElementById('lapelR');
  const lookIndex = document.getElementById('lookIndex');
  function apply(){
    const look = looks[idx];
    if(jacketBody) jacketBody.setAttribute('fill', look.jacket);
    if(lapelL) lapelL.setAttribute('fill', look.lapel);
    if(lapelR) lapelR.setAttribute('fill', look.lapel);
    if(lookIndex) lookIndex.textContent = look.label;
  }
  document.getElementById('nextLook')?.addEventListener('click', ()=>{ idx = (idx+1)%looks.length; apply(); });
  document.getElementById('prevLook')?.addEventListener('click', ()=>{ idx = (idx-1+looks.length)%looks.length; apply(); });
})();

/* ---------------- Customize configurator ---------------- */
(function configurator(){
  document.querySelectorAll('.swatches').forEach(group=>{
    const target = document.getElementById(group.dataset.target);
    const attr = group.dataset.attr;
    group.querySelectorAll('.swatch').forEach(sw=>{
      sw.addEventListener('click', ()=>{
        group.querySelectorAll('.swatch').forEach(s=>s.classList.remove('active'));
        sw.classList.add('active');
        if(target){
          if(target.tagName.toLowerCase()==='g'){
            target.querySelectorAll('*').forEach(child=> child.setAttribute(attr, sw.dataset.value));
          } else {
            target.setAttribute(attr, sw.dataset.value);
          }
        }
      });
    });
  });
  const monoInput = document.getElementById('monogramInput');
  const monoText = document.getElementById('cfgMonogram');
  monoInput?.addEventListener('input', ()=>{
    monoText.textContent = monoInput.value.toUpperCase().slice(0,3) || 'RM';
  });
})();

/* ---------------- Currency toggle ---------------- */
(function currency(){
  const btn = document.getElementById('currencyToggle');
  window.CURRENCY = 'INR';
  const RATE = 1/83; // approx INR -> USD
  btn?.addEventListener('click', ()=>{
    window.CURRENCY = window.CURRENCY === 'INR' ? 'USD' : 'INR';
    btn.textContent = window.CURRENCY === 'INR' ? 'INR ₹' : 'USD $';
    renderProducts();
  });
  window.formatPrice = (inr)=>{
    if(window.CURRENCY === 'USD'){
      return '$' + Math.round(inr*RATE).toLocaleString('en-US');
    }
    return '₹' + inr.toLocaleString('en-IN');
  };
})();

/* ---------------- Shop: product data ---------------- */
const PRODUCTS = [
  { id:1, name:'Midnight Bespoke Suit', cat:'suits', occ:['wedding','reception'], price:68000, designer:true, color:'#26314a', desc:'Super 150s wool in deep midnight blue, hand-finished lapel.' },
  { id:2, name:'Heritage Tweed Blazer', cat:'blazer', occ:['party','festival'], price:34500, designer:false, color:'#5a4632', desc:'Hand-loomed tweed blazer, structured shoulder, horn buttons.' },
  { id:3, name:'Ivory Embroidered Sherwani', cat:'sherwani', occ:['wedding'], price:95000, designer:true, color:'#e7e0d2', desc:'Silk-blend sherwani, hand-embroidered zardozi detailing.' },
  { id:4, name:'Espresso Herringbone Suit', cat:'suits', occ:['reception','party'], price:72000, designer:true, color:'#2e2a28', desc:'Herringbone weave, tailored for boardroom and banquet alike.' },
  { id:5, name:'Bordeaux Velvet Dinner Jacket', cat:'blazer', occ:['party'], price:58000, designer:true, color:'#3d1f22', desc:'Plush velvet dinner jacket with satin shawl lapel.' },
  { id:6, name:'Classic White Tailored Shirt', cat:'shirts', occ:['wedding','reception','party','festival'], price:8500, designer:false, color:'#FDFBF7', desc:'Two-ply cotton, hand-finished collar and cuffs.' },
  { id:7, name:'Onyx Black Tuxedo', cat:'suits', occ:['party'], price:89000, designer:true, color:'#1f1f1f', desc:'Satin-faced peak lapel tuxedo, cut for black-tie evenings.' },
  { id:8, name:'Festive Bandhgala Set', cat:'sherwani', occ:['festival','wedding'], price:47500, designer:false, color:'#8a6b48', desc:'Bandhgala jacket with Nehru collar, festive gold trim.' },
  { id:9, name:'Sky Blue Linen Shirt', cat:'shirts', occ:['party','festival'], price:6200, designer:false, color:'#bcd4e0', desc:'Breathable linen shirt for warm-weather celebrations.' },
];

function productSVG(color){
  return `<svg viewBox="0 0 200 260" xmlns="http://www.w3.org/2000/svg">
    <path d="M70 40 L85 20 L100 12 L115 20 L130 40 L138 150 L124 162 L124 220 L76 220 L76 162 L62 150 Z" fill="${color}" stroke="#3B2B22" stroke-width="1"/>
    <path d="M100 12 L88 26 L94 90 L100 82 Z" fill="none" stroke="#A67C52" stroke-width="1"/>
    <path d="M100 12 L112 26 L106 90 L100 82 Z" fill="none" stroke="#A67C52" stroke-width="1"/>
    <circle cx="100" cy="130" r="1.8" fill="#A67C52"/><circle cx="100" cy="145" r="1.8" fill="#A67C52"/><circle cx="100" cy="160" r="1.8" fill="#A67C52"/>
  </svg>`;
}

function renderProducts(){
  const grid = document.getElementById('shopGrid');
  if(!grid) return;
  const activeCats = [...document.querySelectorAll('.f-cat:checked')].map(c=>c.value);
  const activeOcc = [...document.querySelectorAll('.f-occ:checked')].map(c=>c.value);
  const maxPrice = Number(document.getElementById('priceRange')?.value || 120000);
  const designerOnly = document.getElementById('designerOnly')?.checked;

  const filtered = PRODUCTS.filter(p=>{
    if(activeCats.length && !activeCats.includes(p.cat)) return false;
    if(activeOcc.length && !p.occ.some(o=>activeOcc.includes(o))) return false;
    if(p.price > maxPrice) return false;
    if(designerOnly && !p.designer) return false;
    return true;
  });

  grid.innerHTML = filtered.map(p=>`
    <div class="product-card" data-id="${p.id}">
      <div class="product-media">
        <div class="product-tags">${p.designer?'<span class="tag">Designer</span>':''}</div>
        <button class="wishlist-btn" data-id="${p.id}" aria-label="Add to wishlist">♡</button>
        ${productSVG(p.color)}
      </div>
      <div class="product-info">
        <p class="p-cat">${p.cat}</p>
        <h4>${p.name}</h4>
        <p class="product-price">${window.formatPrice(p.price)}</p>
        <span class="quick-view-btn" data-id="${p.id}">Quick View</span>
      </div>
    </div>
  `).join('') || '<p class="body-text">No pieces match those filters just yet — try widening your selection.</p>';

  // wire wishlist
  grid.querySelectorAll('.wishlist-btn').forEach(btn=>{
    const id = btn.dataset.id;
    if(getWishlist().includes(id)) btn.classList.add('active');
    btn.addEventListener('click', (e)=>{
      e.stopPropagation();
      toggleWishlist(id);
      btn.classList.toggle('active');
    });
  });
  // wire quick view
  grid.querySelectorAll('.quick-view-btn, .product-card').forEach(el=>{
    el.addEventListener('click', ()=> openModal(el.dataset.id || el.closest('.product-card')?.dataset.id));
  });
}

function getWishlist(){
  try{ return JSON.parse(localStorage.getItem('trm_wishlist')||'[]'); }catch(e){ return []; }
}
function toggleWishlist(id){
  let w = getWishlist();
  if(w.includes(id)) w = w.filter(x=>x!==id); else w.push(id);
  try{ localStorage.setItem('trm_wishlist', JSON.stringify(w)); }catch(e){}
}

document.querySelectorAll('.f-cat, .f-occ, #designerOnly').forEach(el=> el.addEventListener('change', renderProducts));
const priceRange = document.getElementById('priceRange');
priceRange?.addEventListener('input', ()=>{
  document.getElementById('priceValue').textContent = window.formatPrice(Number(priceRange.value));
  renderProducts();
});

/* ---------------- Quick view modal ---------------- */
const modalBackdrop = document.getElementById('modalBackdrop');
function openModal(id){
  const p = PRODUCTS.find(x=> String(x.id)===String(id));
  if(!p) return;
  document.getElementById('modalVisual').innerHTML = productSVG(p.color);
  document.getElementById('modalCat').textContent = p.cat;
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalPrice').textContent = window.formatPrice(p.price);
  document.getElementById('modalDesc').textContent = p.desc;
  const sw = document.getElementById('modalSwatches');
  sw.innerHTML = ['#26314a','#3B2B22','#1f1f1f','#5a4632'].map(c=>`<button class="swatch" style="background:${c}"></button>`).join('');
  modalBackdrop.classList.add('open');
  document.getElementById('modalWishlist').onclick = ()=> toggleWishlist(String(p.id));
}
document.getElementById('modalClose')?.addEventListener('click', ()=> modalBackdrop.classList.remove('open'));
modalBackdrop?.addEventListener('click', (e)=>{ if(e.target===modalBackdrop) modalBackdrop.classList.remove('open'); });
document.getElementById('modalAddCart')?.addEventListener('click', ()=>{
  const btn = document.getElementById('modalAddCart');
  btn.textContent = 'Added ✓';
  setTimeout(()=> btn.textContent = 'Add to Bag', 1800);
});

renderProducts();

/* ---------------- Testimonials slider ---------------- */
(function testimonials(){
  const testis = document.querySelectorAll('.testi');
  const dotsWrap = document.getElementById('testiDots');
  let idx = 0;
  testis.forEach((_,i)=>{
    const d = document.createElement('span');
    if(i===0) d.classList.add('active');
    d.addEventListener('click', ()=> show(i));
    dotsWrap.appendChild(d);
  });
  function show(i){
    testis.forEach(t=>t.classList.remove('active'));
    dotsWrap.querySelectorAll('span').forEach(d=>d.classList.remove('active'));
    testis[i].classList.add('active');
    dotsWrap.children[i].classList.add('active');
    idx = i;
  }
  setInterval(()=> show((idx+1)%testis.length), 5500);
})();

/* ---------------- Appointment form ---------------- */
document.getElementById('appointmentForm')?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = 'Thank you — your appointment request has been received. Our stylist will confirm shortly by phone or email.';
  e.target.reset();
});

/* ---------------- Mobile nav burger ---------------- */
document.getElementById('navBurger')?.addEventListener('click', ()=>{
  const nav = document.getElementById('mainNav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.cssText += 'position:fixed; top:70px; left:0; right:0; background:var(--bg); flex-direction:column; padding:24px 32px; gap:20px; border-bottom:1px solid var(--border); z-index:400;';
});

/* ---------------- Ambient particles ---------------- */
(function particles(){
  const wrap = document.getElementById('particles');
  if(!wrap) return;
  for(let i=0;i<26;i++){
    const p = document.createElement('div');
    const size = Math.random()*3+1;
    p.style.cssText = `position:absolute; width:${size}px; height:${size}px; border-radius:50%; background:rgba(166,124,82,${Math.random()*0.4+0.15}); left:${Math.random()*100}%; top:${Math.random()*100}%; animation: floaty ${8+Math.random()*10}s ease-in-out ${Math.random()*5}s infinite;`;
    wrap.appendChild(p);
  }
  const style = document.createElement('style');
  style.textContent = `@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-40px)}}`;
  document.head.appendChild(style);
})();
