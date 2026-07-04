/* =========================================================
   آشیانه — منطق مشترک صفحات (هدر، فوتر، آیکن‌ها، امضای بصری)
   ========================================================= */

const BIRD_SILHOUETTE = `
  <path d="M4 27c3-9 11-16 21-16 3 0 5 .4 7 1-1-4-4-7-8-8 6-2 12 1 15 6 3-1 6-1 9 1-2 1-4 2-5 4 3 3 4 7 3 11-2 8-10 13-19 13-6 0-11-2-15-5-3 1-5 1-8-1 2-1 3-2 4-4-2-1-3-1-4 0-1-1-1-2 0-2z" />
  <circle cx="34" cy="14" r="2.1" fill="var(--dot,#fff)"/>
`;

function birdIcon(size, color){
  return `<svg viewBox="0 0 52 40" width="${size}" height="${size}" fill="${color}">${BIRD_SILHOUETTE}</svg>`;
}

function getParam(name){
  return new URLSearchParams(window.location.search).get(name);
}

function catBySlug(slug){
  return CATEGORIES.find(c => c.slug === slug);
}

/* ---------- Header ---------- */
function renderHeader(active){
  const links = [
    { href: 'index.html', label: 'خانه', key: 'home' },
    { href: 'category.html', label: 'دسته‌بندی پرندگان', key: 'cat' },
    { href: 'articles.html', label: 'همه مقالات', key: 'articles' },
    { href: 'about.html', label: 'درباره ما', key: 'about' }
  ];
  const nav = links.map(l =>
    `<a href="${l.href}" class="${active === l.key ? 'active' : ''}">${l.label}</a>`
  ).join('');

  document.getElementById('site-header').innerHTML = `
    <div class="container bar">
      <a href="index.html" class="brand">
        <span class="brand-mark">${birdIcon(40, '#F4B942')}</span>
        <span>آشیانه<small>نگهداری و پرورش پرندگان زینتی</small></span>
      </a>
      <nav class="main-nav"><ul>${nav}</ul></nav>
    </div>
  `;
}

/* ---------- Footer ---------- */
function renderFooter(){
  document.getElementById('site-footer').innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>آشیانه</h4>
          <p>مرجع فارسی نگهداری و پرورش پرندگان زینتی؛ قناری، مرغ عشق، کاکاتیل، فنچ، لاوبرد و طوطی‌های کوچک.</p>
        </div>
        <div>
          <h4>دسترسی سریع</h4>
          <a href="index.html">صفحه اصلی</a>
          <a href="category.html">دسته‌بندی پرندگان</a>
          <a href="articles.html">همه مقالات</a>
        </div>
        <div>
          <h4>درباره سایت</h4>
          <a href="about.html">درباره آشیانه</a>
          <a href="about.html#contact">تماس با ما</a>
          <a href="about.html#ads">تبلیغات در سایت</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ۱۴۰۴ آشیانه — تمامی حقوق محفوظ است.</span>
        <span>محتوای این سایت جنبه‌ی آموزشی دارد و جایگزین مشاوره‌ی دامپزشک نیست.</span>
      </div>
    </div>
  `;
}

/* ---------- Perch divider (signature element) ---------- */
function renderPerch(el, emojis){
  const birds = emojis || ['🐤','🦜','🐦'];
  el.innerHTML = `
    <svg viewBox="0 0 1200 46" preserveAspectRatio="none">
      <path d="M0 30 C 200 10, 400 42, 600 24 S 1000 6, 1200 26"
            fill="none" stroke="#1B4B43" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
    </svg>
    <div class="perch-birds">${birds.map(b => `<span>${b}</span>`).join('')}</div>
  `;
}

/* ---------- Category icon wrap ---------- */
function catIconHtml(cat){
  return `<div class="icon-wrap" style="background:${cat.color}22">${birdIcon(28, cat.color)}</div>`;
}

/* ---------- Article card ---------- */
function articleCardHtml(a){
  const cat = catBySlug(a.category);
  return `
    <a class="article-card" href="article.html?id=${a.id}">
      <span class="eyebrow">${a.tag} · ${cat ? cat.title : ''}</span>
      <h3>${a.title}</h3>
      <p>${a.summary}</p>
      <span class="read">مطالعه راهنما ←</span>
    </a>
  `;
}
