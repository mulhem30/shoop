// ===== Helpers =====
const $ = (q,ctx=document)=>ctx.querySelector(q);
const $$ = (q,ctx=document)=>Array.from(ctx.querySelectorAll(q));

const root = document.documentElement;
const year = $('#year'); if (year) year.textContent = new Date().getFullYear();

// ===== Mobile menu =====
const burger = $('#burger');
const navLinks = $('.nav__links');
if (burger){
  burger.addEventListener('click', ()=>{
    const open = navLinks.style.display === 'flex';
    navLinks.style.display = open ? 'none' : 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.gap = '12px';
    navLinks.style.background = getComputedStyle(document.body).getPropertyValue('--card');
    navLinks.style.padding = '12px';
    navLinks.style.borderRadius = '14px';
    navLinks.style.border = '1px solid var(--stroke)';
    navLinks.style.position = 'absolute';
    navLinks.style.top = '60px';
    navLinks.style.right = '14px';
  });
}

// ===== Theme toggle =====
const themeToggle = $('#themeToggle');
const setTheme = (mode)=>{
  if (mode==='light'){ document.documentElement.classList.add('light'); }
  else { document.documentElement.classList.remove('light'); }
  localStorage.setItem('theme', mode);
};
const savedTheme = localStorage.getItem('theme');
if (savedTheme) setTheme(savedTheme);
themeToggle?.addEventListener('click', ()=>{
  const isLight = document.documentElement.classList.toggle('light');
  localStorage.setItem('theme', isLight ? 'light':'dark');
});

// ===== Language toggle (AR/EN) =====
const langToggle = $('#langToggle');
const i18n = {
  ar: {
    nav_products:"المنتجات", nav_categories:"التصنيفات", nav_features:"المزايا", nav_testimonials:"قالوا عنا", nav_faq:"الأسئلة",
    hero_eyebrow:"متجر رقمي فخم", hero_title:"نبني أصولًا رقمية تُبهر <span class='gradtxt'>وتبيع</span>",
    hero_subtitle:"قوالب مواقع، واجهات UI/UX، عناصر برمجية جاهزة — صُممت بعناية لتزيد التحويل وتقلل وقت التطوير.",
    cta_explore:"تصفّح المنتجات", btn_shopnow:"ابدأ التسوّق الآن", btn_learn:"اعرف أكثر",
    cat_title:"تصفّح حسب التصنيف", cat_sub:"اختر مجال يناسبك — كل عنصر مُلمّع وجاهز للعمل.",
    prod_title:"منتجات مختارة", prod_sub:"كل منتج يتضمن تحديثات مدى الحياة ودليل استخدام مختصر.",
    feat_title:"ليش متجر مُلهم مختلف؟", feat_sub:"نركّز على النتيجة: تجربة مستخدم تبهر… وبيع أسرع.",
    testi_title:"قالوا عنّا", faq_title:"الأسئلة الشائعة"
  },
  en: {
    nav_products:"Products", nav_categories:"Categories", nav_features:"Features", nav_testimonials:"Testimonials", nav_faq:"FAQ",
    hero_eyebrow:"Premium Digital Store", hero_title:"We craft digital assets that <span class='gradtxt'>wow & convert</span>",
    hero_subtitle:"Landing kits, UI packs, and ready-to-ship code—engineered to boost conversions and cut build time.",
    cta_explore:"Explore Products", btn_shopnow:"Shop now", btn_learn:"Learn more",
    cat_title:"Browse by category", cat_sub:"Pick your arena—each item is polished and production-ready.",
    prod_title:"Featured products", prod_sub:"Lifetime updates + a quick-start guide included in every item.",
    feat_title:"Why Mulhem is different", feat_sub:"We obsess over outcomes: delightful UX and faster sales.",
    testi_title:"What clients say", faq_title:"Common questions"
  }
};
let currentLang = 'ar';
const applyI18n = ()=>{
  $$('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    el.innerHTML = i18n[currentLang][key] || el.innerHTML;
  });
  if (currentLang==='en'){ document.documentElement.setAttribute('dir','ltr'); document.documentElement.lang='en'; }
  else { document.documentElement.setAttribute('dir','rtl'); document.documentElement.lang='ar'; }
};
applyI18n();
langToggle?.addEventListener('click', ()=>{
  currentLang = currentLang==='ar' ? 'en' : 'ar';
  applyI18n();
});

// ===== Category filters =====
const chips = $$('.chip');
const products = $$('.product');
const applyFilter = (tag)=>{
  products.forEach(card=>{
    const ok = tag==='all' || (card.dataset.tags||'').includes(tag);
    card.style.display = ok ? '' : 'none';
  });
  chips.forEach(c=>c.classList.toggle('is-active', c.dataset.filter===tag));
};
chips.forEach(chip=>chip.addEventListener('click', ()=>applyFilter(chip.dataset.filter)));
$$('#categories .cat-card').forEach(card=>card.addEventListener('click', (e)=>{
  e.preventDefault(); applyFilter(card.dataset.filter); location.hash = '#products';
}));

// ===== Quick Buy modal (محاكاة) =====
const quickBuy = $('#quickBuy');
const buyBtns = $$('.buy');
const qbTitle = $('#qbTitle'), qbPrice = $('#qbPrice');
buyBtns.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const card = btn.closest('.card');
    qbTitle.textContent = card.querySelector('h3').textContent;
    qbPrice.textContent = card.querySelector('.price span')?.textContent || '—';
    quickBuy.showModal();
  });
});
$('.modal__close')?.addEventListener('click', ()=>quickBuy.close());

// ===== Carousel =====
const carousel = $('#carousel');
const cards = $$('.tcard', carousel);
const dotsWrap = $('#carouselDots');
cards.forEach((_,i)=>{
  const b = document.createElement('button');
  if (i===0) b.classList.add('is-active');
  b.addEventListener('click', ()=>go(i));
  dotsWrap.appendChild(b);
});
let idx = 0; let timer;
function go(i){
  idx = i;
  cards.forEach((c,j)=>c.classList.toggle('is-active', j===i));
  dotsWrap.querySelectorAll('button').forEach((d,j)=>d.classList.toggle('is-active', j===i));
  clearInterval(timer); timer = setInterval(next, 5000);
}
function next(){ go((idx+1) % cards.length); }
timer = setInterval(next, 5000);

// ===== WhatsApp link (مش في الهيرو) =====
const whNumber = '9665XXXXXXXX'; // <-- عدّلي الرقم مع كود الدولة بدون +
const msg = encodeURIComponent('مرحبا مُلهم! أريد مساعدة بخصوص منتج.');
const whURL = `https://wa.me/${whNumber}?text=${msg}`;
$('#whLink').setAttribute('href', whURL);
$('#floatingWh').setAttribute('href', whURL);

// ===== Performance niceties =====
if ('scrollBehavior' in document.documentElement.style){
  $$('.nav a').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href'); if (!href?.startsWith('#')) return;
      e.preventDefault(); document.querySelector(href)?.scrollIntoView({behavior:'smooth'});
    });
  });
}