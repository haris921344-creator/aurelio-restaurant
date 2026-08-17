/* =========================================================
   AURELIO — Main Script
========================================================= */
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LENIS SMOOTH SCROLL ---------- */
  let lenis;
  try{
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
  }catch(e){ /* Lenis optional */ }

  /* ---------- CUSTOM CURSOR ---------- */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  let mx=0,my=0,rx=0,ry=0;
  window.addEventListener('mousemove', e=>{
    mx=e.clientX; my=e.clientY;
    dot.style.left=mx+'px'; dot.style.top=my+'px';
  });
  (function loop(){ rx+=(mx-rx)*.15; ry+=(my-ry)*.15; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); })();
  document.querySelectorAll('a,button,.pill,.dish-card,.ing-card,input,select,.wine-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('active'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('active'));
  });

  /* ---------- MAGNETIC BUTTONS ---------- */
  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      gsap.to(btn,{ x:x*.3, y:y*.4, duration:.4, ease:'power3.out' });
    });
    btn.addEventListener('mouseleave', ()=> gsap.to(btn,{x:0,y:0,duration:.5,ease:'elastic.out(1,0.4)'}) );
  });

  /* ---------- PARTICLES ---------- */
  const particleWrap = document.getElementById('particles');
  if(particleWrap){
    for(let i=0;i<26;i++){
      const p = document.createElement('div');
      p.className='particle';
      p.style.left = Math.random()*100+'%';
      p.style.top = Math.random()*100+'%';
      p.style.opacity = .2 + Math.random()*.5;
      particleWrap.appendChild(p);
      gsap.to(p,{ y: (Math.random()*80+40)*-1, x: (Math.random()-0.5)*60, duration: 4+Math.random()*6, repeat:-1, yoyo:true, ease:'sine.inOut', delay: Math.random()*4 });
    }
  }

  /* ---------- LOADER ---------- */
  const loader = document.getElementById('loader');
  const tlLoad = gsap.timeline({
    onComplete(){
      loader.classList.add('hidden');
      gsap.to(loader,{ autoAlpha:0, duration:.8, onComplete(){ loader.style.display='none'; playHero(); } });
    }
  });
  tlLoad
    .to('.loader-ring',{ strokeDashoffset:0, duration:1.6, ease:'power2.inOut' })
    .to('.loader-letter',{ opacity:1, duration:.6 }, '-=1')
    .to('.loader-word span',{ opacity:1, y:0, duration:.6, stagger:.05, ease:'power3.out' }, '-=1.2')
    .to('.loader-bar-fill',{ width:'100%', duration:1.2, ease:'power2.inOut' }, '-=.4');

  document.getElementById('soundToggle').addEventListener('click', function(){
    this.classList.toggle('on');
    const i=this.querySelector('i');
    i.classList.toggle('fa-volume-xmark'); i.classList.toggle('fa-volume-high');
  });

  /* ---------- HERO REVEAL ---------- */
  function playHero(){
    gsap.timeline()
      .to('.hero-eyebrow',{ opacity:1, y:0, duration:.8, ease:'power3.out' })
      .to('.hero-title .line',{ opacity:1, y:0, duration:1, stagger:.12, ease:'power3.out' }, '-=.5')
      .to('.hero-sub',{ opacity:1, y:0, duration:.9, ease:'power3.out' }, '-=.6')
      .to('.hero-actions',{ opacity:1, y:0, duration:.8, ease:'power3.out' }, '-=.6')
      .to('.hero-stats',{ opacity:1, y:0, duration:.8, ease:'power3.out', onComplete:countUp }, '-=.5')
      .to('.hero-glass',{ opacity:1, y:0, duration:.9, ease:'power3.out' }, '-=.7')
      .fromTo('.hero-bg-image',{scale:1.15},{scale:1.02, duration:2.6, ease:'power2.out'}, 0)
      .fromTo('.hero-float',{ opacity:0, scale:.7 },{ opacity:1, scale:1, duration:1, stagger:.12, ease:'back.out(1.6)' }, '-=2');
  }

  /* ---------- COUNT UP STATS ---------- */
  function countUp(){
    document.querySelectorAll('.stat-num').forEach(el=>{
      const target = +el.dataset.count;
      gsap.to(el,{ innerText:target, duration:1.8, ease:'power2.out', snap:{innerText:1},
        onUpdate(){ el.textContent = Math.round(el.innerText); } });
    });
  }
  // For stats appearing later on scroll (stats band)
  ScrollTrigger.create({
    trigger:'.stats-band', start:'top 75%', once:true,
    onEnter:()=>{
      document.querySelectorAll('.stats-band .stat-num').forEach(el=>{
        const target = +el.dataset.count;
        gsap.to(el,{ innerText:target, duration:1.8, ease:'power2.out', snap:{innerText:1},
          onUpdate(){ el.textContent = Math.round(el.innerText); } });
      });
    }
  });

  /* ---------- MOUSE PARALLAX HERO ---------- */
  const hero = document.getElementById('hero');
  hero.addEventListener('mousemove', e=>{
    const cx = (e.clientX/window.innerWidth - .5);
    const cy = (e.clientY/window.innerHeight - .5);
    document.querySelectorAll('.hero-float').forEach(el=>{
      const speed = +el.dataset.speed || .5;
      gsap.to(el,{ x: cx*speed*60, y: cy*speed*60, duration:.6, ease:'power2.out' });
    });
    gsap.to('.hero-bg-image',{ x: cx*-20, y: cy*-20, duration:1, ease:'power2.out' });
  });

  /* ---------- SCROLL REVEALS ---------- */
  gsap.utils.toArray('[data-reveal]').forEach(el=>{
    if(el.closest('.hero')) return; // hero handled separately
    ScrollTrigger.create({
      trigger: el, start:'top 88%',
      onEnter:()=> gsap.to(el,{ opacity:1, y:0, duration:.9, ease:'power3.out' })
    });
  });

  /* ---------- PARALLAX ELEMENTS (data-speed) ---------- */
  gsap.utils.toArray('[data-speed]').forEach(el=>{
    if(el.closest('.hero')) return;
    const speed = +el.dataset.speed;
    gsap.to(el,{
      y: () => -100*speed,
      ease:'none',
      scrollTrigger:{ trigger: el.closest('section'), start:'top bottom', end:'bottom top', scrub:1 }
    });
  });

  /* ---------- HEADER SCROLL STATE ---------- */
  const header = document.getElementById('siteHeader');
  ScrollTrigger.create({
    start: 100, end: 99999,
    onUpdate: self => header.classList.toggle('scrolled', self.scroll() > 80)
  });

  /* ---------- SCROLL PROGRESS BAR ---------- */
  gsap.to('.scroll-progress-fill',{
    width:'100%', ease:'none',
    scrollTrigger:{ trigger: document.body, start:'top top', end:'bottom bottom', scrub:.3 }
  });

  /* ---------- BACK TO TOP ---------- */
  const backTop = document.getElementById('backToTop');
  ScrollTrigger.create({ start:600, onUpdate: self => backTop.classList.toggle('show', self.scroll()>600) });
  backTop.addEventListener('click', ()=> lenis ? lenis.scrollTo(0) : window.scrollTo({top:0,behavior:'smooth'}));

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', ()=>{
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    hamburger.classList.remove('active'); mobileMenu.classList.remove('open');
  }));

  /* ---------- THEME TOGGLE (dark/light accent) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  themeToggle.addEventListener('click', ()=>{
    document.body.classList.toggle('light-mode');
    const i = themeToggle.querySelector('i');
    i.classList.toggle('fa-moon'); i.classList.toggle('fa-sun');
  });

  /* ---------- SEARCH OVERLAY ---------- */
  const searchOverlay = document.getElementById('searchOverlay');
  document.getElementById('searchToggle').addEventListener('click', ()=>{
    searchOverlay.classList.add('open');
    document.getElementById('searchInput').focus();
  });
  document.getElementById('searchClose').addEventListener('click', ()=> searchOverlay.classList.remove('open'));
  document.getElementById('searchInput').addEventListener('input', function(){
    const q = this.value.toLowerCase().trim();
    const box = document.getElementById('searchResults');
    box.innerHTML='';
    if(!q) return;
    MENU_ITEMS.filter(m=>m.name.toLowerCase().includes(q)).slice(0,8).forEach(m=>{
      const row = document.createElement('div');
      row.className='search-result-item';
      row.innerHTML = `<span>${m.name}</span><span>$${m.price}</span>`;
      box.appendChild(row);
    });
  });

  /* ---------- NEWSLETTER POPUP ---------- */
  const newsletterPopup = document.getElementById('newsletterPopup');
  let newsletterShown = false;
  ScrollTrigger.create({
    trigger:'.dishes', start:'top 60%', once:true,
    onEnter:()=>{ if(!newsletterShown){ setTimeout(()=>{ newsletterPopup.classList.add('show'); newsletterShown=true; },800); } }
  });
  document.getElementById('newsletterClose').addEventListener('click', ()=> newsletterPopup.classList.remove('show'));
  document.getElementById('newsletterForm').addEventListener('submit', e=>{
    e.preventDefault();
    newsletterPopup.querySelector('h3').textContent = 'Welcome to the table.';
    newsletterPopup.querySelector('p').textContent = "You'll hear from us soon.";
    newsletterPopup.querySelector('form').style.display='none';
  });

  /* =========================================================
     CART SYSTEM
  ========================================================= */
  let cart = JSON.parse(localStorage.getItem('aurelio-cart') || '[]');
  let discount = 0;

  function saveCart(){ localStorage.setItem('aurelio-cart', JSON.stringify(cart)); }

  function findItemData(id){
    return MENU_ITEMS.find(m=>m.id===id) || {
      id, name: id, price: 0, img:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=200&auto=format&fit=crop'
    };
  }

  function addToCart(id, name, price, img){
    const existing = cart.find(c=>c.id===id);
    if(existing){ existing.qty++; }
    else{ cart.push({ id, name, price:+price, img, qty:1 }); }
    saveCart(); renderCart(); openCart(); pulseBadge('cartBadge');
  }

  function pulseBadge(id){
    const el = document.getElementById(id);
    gsap.fromTo(el,{scale:1.6},{scale:1,duration:.4,ease:'back.out(3)'});
  }

  function renderCart(){
    const wrap = document.getElementById('cartItems');
    const badge = document.getElementById('cartBadge');
    const totalQty = cart.reduce((s,c)=>s+c.qty,0);
    badge.textContent = totalQty;

    if(cart.length===0){
      wrap.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-bag-shopping" style="font-size:28px;margin-bottom:14px;display:block;color:var(--grey);"></i>Your cart is empty.<br>Add a dish to begin.</div>';
    } else {
      wrap.innerHTML = cart.map(c=>`
        <div class="cart-item" data-id="${c.id}">
          <img src="${c.img}" alt="${c.name}">
          <div class="cart-item-info">
            <h5>${c.name}</h5>
            <span>$${c.price.toFixed(2)}</span>
            <div class="qty-control">
              <button class="qty-dec">−</button>
              <span>${c.qty}</span>
              <button class="qty-inc">+</button>
            </div>
          </div>
          <button class="cart-remove"><i class="fa-solid fa-trash"></i></button>
        </div>`).join('');
    }

    const subtotal = cart.reduce((s,c)=>s+c.qty*c.price,0);
    const tax = subtotal*0.08;
    const total = Math.max(subtotal+tax-discount,0);
    document.getElementById('cartSubtotal').textContent = '$'+subtotal.toFixed(2);
    document.getElementById('cartTax').textContent = '$'+tax.toFixed(2);
    document.getElementById('cartTotal').textContent = '$'+total.toFixed(2);
    document.getElementById('discountRow').style.display = discount>0 ? 'flex':'none';
    document.getElementById('cartDiscount').textContent = '-$'+discount.toFixed(2);
  }

  document.getElementById('cartItems').addEventListener('click', e=>{
    const row = e.target.closest('.cart-item');
    if(!row) return;
    const id = row.dataset.id;
    const item = cart.find(c=>c.id===id);
    if(e.target.closest('.qty-inc')){ item.qty++; }
    else if(e.target.closest('.qty-dec')){ item.qty--; if(item.qty<=0) cart = cart.filter(c=>c.id!==id); }
    else if(e.target.closest('.cart-remove')){ cart = cart.filter(c=>c.id!==id); }
    saveCart(); renderCart();
  });

  document.getElementById('applyCoupon').addEventListener('click', ()=>{
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const subtotal = cart.reduce((s,c)=>s+c.qty*c.price,0);
    if(code==='AURELIO10'){ discount = subtotal*0.10; }
    else if(code==='TAVOLA20'){ discount = subtotal*0.20; }
    else { discount = 0; if(code) alert('Coupon not recognized. Try AURELIO10.'); }
    renderCart();
  });

  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  function openCart(){ cartDrawer.classList.add('open'); cartOverlay.classList.add('open'); }
  function closeCart(){ cartDrawer.classList.remove('open'); cartOverlay.classList.remove('open'); }
  document.getElementById('cartToggle').addEventListener('click', ()=>{ renderCart(); openCart(); });
  document.getElementById('cartClose').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  document.getElementById('checkoutBtn').addEventListener('click', ()=>{
    if(cart.length===0){ alert('Your cart is empty.'); return; }
    const lines = cart.map(c=>`• ${c.name} ×${c.qty}`).join('\n');
    const subtotal = cart.reduce((s,c)=>s+c.qty*c.price,0);
    const tax = subtotal*0.08;
    const total = Math.max(subtotal+tax-discount,0);
    const delivery = document.querySelector('input[name="delivery"]:checked').value;
    const message =
`Hello!
I'd like to place an order.

Items
${lines}

Delivery: ${delivery}
Total: $${total.toFixed(2)}

Thank you.`;
    const WHATSAPP_NUMBER = '390551234567'; // ← change this number
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  });

  // Signature dish "Add" buttons
  document.querySelectorAll('.dish-card').forEach(card=>{
    card.querySelector('.add-btn').addEventListener('click', ()=>{
      addToCart(card.dataset.id, card.dataset.name, card.dataset.price, card.querySelector('img').src);
    });
  });

  renderCart();

  /* =========================================================
     WISHLIST
  ========================================================= */
  let wishlist = JSON.parse(localStorage.getItem('aurelio-wishlist') || '[]');

  function saveWishlist(){ localStorage.setItem('aurelio-wishlist', JSON.stringify(wishlist)); }

  function renderWishlist(){
    const badge = document.getElementById('wishlistBadge');
    badge.textContent = wishlist.length;
    const wrap = document.getElementById('wishlistItems');
    if(wishlist.length===0){
      wrap.innerHTML = '<div class="cart-empty"><i class="fa-regular fa-heart" style="font-size:26px;margin-bottom:14px;display:block;color:var(--grey);"></i>Your wishlist is empty.<br>Tap the heart on any dish to save it.</div>';
      return;
    }
    wrap.innerHTML = wishlist.map(w => `
      <div class="wishlist-item" data-id="${w.id}">
        <img src="${w.img}" alt="${w.name}">
        <div class="wishlist-item-info">
          <h5>${w.name}</h5>
          <span>$${w.price.toFixed(2)}</span>
        </div>
        <button class="wishlist-move" title="Move to cart"><i class="fa-solid fa-bag-shopping"></i></button>
        <button class="wishlist-remove" title="Remove"><i class="fa-solid fa-trash"></i></button>
      </div>`).join('');
  }

  function toggleWishlist(id, name, price, img, btnEl){
    const idx = wishlist.findIndex(w=>w.id===id);
    if(idx>-1){
      wishlist.splice(idx,1);
      if(btnEl){ btnEl.classList.remove('active'); btnEl.querySelector('i').classList.replace('fa-solid','fa-regular'); }
    } else {
      wishlist.push({ id, name, price:+price, img });
      if(btnEl){ btnEl.classList.add('active'); btnEl.querySelector('i').classList.replace('fa-regular','fa-solid'); }
      pulseBadge('wishlistBadge');
    }
    saveWishlist(); renderWishlist();
  }

  const wishlistDrawer = document.getElementById('wishlistDrawer');
  const wishlistOverlay = document.getElementById('wishlistOverlay');
  function openWishlist(){ renderWishlist(); wishlistDrawer.classList.add('open'); wishlistOverlay.classList.add('open'); }
  function closeWishlist(){ wishlistDrawer.classList.remove('open'); wishlistOverlay.classList.remove('open'); }
  document.getElementById('wishlistToggle').addEventListener('click', openWishlist);
  document.getElementById('wishlistClose').addEventListener('click', closeWishlist);
  wishlistOverlay.addEventListener('click', closeWishlist);

  document.getElementById('wishlistItems').addEventListener('click', e=>{
    const row = e.target.closest('.wishlist-item');
    if(!row) return;
    const id = row.dataset.id;
    const item = wishlist.find(w=>w.id===id);
    if(e.target.closest('.wishlist-move')){
      addToCart(item.id, item.name, item.price, item.img);
      wishlist = wishlist.filter(w=>w.id!==id);
      saveWishlist(); renderWishlist();
      // sync heart icons on page (dish cards / menu grid)
      document.querySelectorAll(`[data-id="${id}"] .dish-fav, .menu-fav[data-id="${id}"]`).forEach(b=>{
        b.classList.remove('active'); b.querySelector('i')?.classList.replace('fa-solid','fa-regular');
      });
    } else if(e.target.closest('.wishlist-remove')){
      wishlist = wishlist.filter(w=>w.id!==id);
      saveWishlist(); renderWishlist();
      document.querySelectorAll(`[data-id="${id}"] .dish-fav, .menu-fav[data-id="${id}"]`).forEach(b=>{
        b.classList.remove('active'); b.querySelector('i')?.classList.replace('fa-solid','fa-regular');
      });
    }
  });

  // Signature dish heart buttons
  document.querySelectorAll('.dish-card').forEach(card=>{
    const favBtn = card.querySelector('.dish-fav');
    const id = card.dataset.id;
    if(wishlist.some(w=>w.id===id)){ favBtn.classList.add('active'); favBtn.querySelector('i').classList.replace('fa-regular','fa-solid'); }
    favBtn.addEventListener('click', ()=>{
      toggleWishlist(id, card.dataset.name, card.dataset.price, card.querySelector('.dish-img img').src, favBtn);
    });
  });

  renderWishlist();

  /* =========================================================
     MENU RENDER + FILTER + SEARCH + SORT
  ========================================================= */
  const menuGrid = document.getElementById('menuGrid');
  let activeCat = 'all';
  let sortMode = 'default';
  let searchTerm = '';

  function renderMenu(){
    let items = MENU_ITEMS.filter(m => (activeCat==='all' || m.cat===activeCat) && m.name.toLowerCase().includes(searchTerm));
    if(sortMode==='price-asc') items = [...items].sort((a,b)=>a.price-b.price);
    if(sortMode==='price-desc') items = [...items].sort((a,b)=>b.price-a.price);
    if(sortMode==='name') items = [...items].sort((a,b)=>a.name.localeCompare(b.name));

    if(items.length===0){
      menuGrid.innerHTML = '<div class="menu-empty">No dishes match your search. Try another term.</div>';
      return;
    }

    menuGrid.innerHTML = items.map(m => `
      <article class="menu-item-card">
        <div class="menu-item-img"><img src="${m.img}" alt="${m.name}"></div>
        <div class="menu-item-body">
          <div class="menu-item-head"><h4>${m.name}</h4><span class="price">$${m.price}</span></div>
          <p>${m.desc}</p>
          <div class="menu-item-actions">
            <button class="menu-add" data-id="${m.id}" title="Add to cart"><i class="fa-solid fa-plus"></i></button>
            <button class="menu-fav ${wishlist.some(w=>w.id===m.id)?'active':''}" data-id="${m.id}" title="Add to wishlist"><i class="fa-${wishlist.some(w=>w.id===m.id)?'solid':'regular'} fa-heart"></i></button>
          </div>
        </div>
      </article>`).join('');
  }
  renderMenu();

  document.getElementById('menuPills').addEventListener('click', e=>{
    const pill = e.target.closest('.pill');
    if(!pill) return;
    document.querySelectorAll('.pill').forEach(p=>p.classList.remove('active'));
    pill.classList.add('active');
    activeCat = pill.dataset.cat;
    renderMenu();
  });
  document.getElementById('menuSearch').addEventListener('input', function(){
    searchTerm = this.value.toLowerCase().trim();
    renderMenu();
  });
  document.getElementById('menuSort').addEventListener('change', function(){
    sortMode = this.value;
    renderMenu();
  });
  menuGrid.addEventListener('click', e=>{
    const addBtn = e.target.closest('.menu-add');
    const favBtn = e.target.closest('.menu-fav');
    if(addBtn){
      const m = findItemData(addBtn.dataset.id);
      addToCart(m.id, m.name, m.price, m.img);
    }
    if(favBtn){
      const m = findItemData(favBtn.dataset.id);
      toggleWishlist(m.id, m.name, m.price, m.img, favBtn);
    }
  });

  /* =========================================================
     GALLERY MASONRY
  ========================================================= */
  const masonry = document.getElementById('masonry');
  masonry.innerHTML = GALLERY_IMAGES.map(g => `
    <div class="masonry-item"><img src="${g.img}" loading="lazy" alt="Aurelio gallery"></div>
  `).join('');

  /* =========================================================
     INSTAGRAM GRID
  ========================================================= */
  const instaGrid = document.getElementById('instaGrid');
  instaGrid.innerHTML = INSTAGRAM_POSTS.map(src => `
    <a class="insta-item" href="#" onclick="return false;"><img src="${src}" loading="lazy" alt="Instagram post"></a>
  `).join('');

  /* =========================================================
     TESTIMONIAL SLIDER
  ========================================================= */
  const testiTrack = document.getElementById('testiTrack');
  const testiCards = document.querySelectorAll('.testi-card');
  let testiIndex = 0;
  function updateTesti(){ testiTrack.style.transform = `translateX(-${testiIndex*100}%)`; }
  document.getElementById('testiNext').addEventListener('click', ()=>{
    testiIndex = (testiIndex+1) % testiCards.length; updateTesti();
  });
  document.getElementById('testiPrev').addEventListener('click', ()=>{
    testiIndex = (testiIndex-1+testiCards.length) % testiCards.length; updateTesti();
  });
  let testiAuto = setInterval(()=>{ testiIndex=(testiIndex+1)%testiCards.length; updateTesti(); }, 6000);

  /* =========================================================
     WINE DRAG SCROLL
  ========================================================= */
  const wineScroll = document.getElementById('wineScroll');
  let isDown=false, startX, scrollLeft;
  wineScroll.addEventListener('mousedown', e=>{ isDown=true; wineScroll.classList.add('dragging'); startX=e.pageX-wineScroll.offsetLeft; scrollLeft=wineScroll.scrollLeft; });
  wineScroll.addEventListener('mouseleave', ()=>{ isDown=false; wineScroll.classList.remove('dragging'); });
  wineScroll.addEventListener('mouseup', ()=>{ isDown=false; wineScroll.classList.remove('dragging'); });
  wineScroll.addEventListener('mousemove', e=>{
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - wineScroll.offsetLeft;
    wineScroll.scrollLeft = scrollLeft - (x-startX)*1.4;
  });

  /* =========================================================
     FAQ ACCORDION
  ========================================================= */
  document.querySelectorAll('.faq-q').forEach(q=>{
    q.addEventListener('click', ()=>{
      const item = q.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i=>{ i.classList.remove('open'); i.querySelector('.faq-a').style.maxHeight = null; });
      if(!isOpen){ item.classList.add('open'); answer.style.maxHeight = answer.scrollHeight+'px'; }
    });
  });

  /* =========================================================
     VIDEO EXPERIENCE PLAY BUTTON
  ========================================================= */
  document.getElementById('videoPlayBtn').addEventListener('click', function(){
    const icon = this.querySelector('i');
    icon.classList.toggle('fa-play'); icon.classList.toggle('fa-pause');
    gsap.to('.video-bar-fill', { width: icon.classList.contains('fa-pause') ? '100%':'30%', duration: icon.classList.contains('fa-pause') ? 20:0.4, ease:'none' });
  });
  document.getElementById('videoMute').addEventListener('click', function(){
    this.querySelector('i').classList.toggle('fa-volume-xmark');
    this.querySelector('i').classList.toggle('fa-volume-high');
  });

  /* =========================================================
     RESERVATION FORM
  ========================================================= */
  document.getElementById('reserveForm').addEventListener('submit', function(e){
    e.preventDefault();
    const btn = this.querySelector('button');
    btn.textContent = 'Request Sent ✓';
    btn.style.pointerEvents='none';
    setTimeout(()=>{ btn.textContent = 'Confirm Request'; btn.style.pointerEvents='auto'; this.reset(); }, 3000);
  }.bind(document.getElementById('reserveForm')));

  /* =========================================================
     FOOTER NEWSLETTER
  ========================================================= */
  document.querySelector('.footer-newsletter form')?.addEventListener('submit', e=>{
    e.preventDefault();
    e.target.querySelector('input').value='';
    e.target.querySelector('button').innerHTML = '<i class="fa-solid fa-check"></i>';
  });

  /* ---------- Refresh ScrollTrigger after layout settles ---------- */
  window.addEventListener('load', ()=> ScrollTrigger.refresh());

  /* ---------- ESC KEY CLOSES ALL OVERLAYS ---------- */
  document.addEventListener('keydown', e=>{
    if(e.key !== 'Escape') return;
    searchOverlay.classList.remove('open');
    closeCart();
    closeWishlist();
    newsletterPopup.classList.remove('show');
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
  });
});
