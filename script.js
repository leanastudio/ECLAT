/* ─── TRANSLATIONS ──────────────────────────────────────────────────────── */
const translations = {
  de: {
    'nav.histoire':   "L'Histoire",
    'nav.menu':       'Le Menu',
    'nav.equipe':     "L'Équipe",
    'nav.cta':        'Réserver',

    'hero.eyebrow':   'Waldorf Astoria Shanghai on the Bund · 58<sup>ème</sup> Étage',
    'hero.cta':       'Table réserver',
    'hero.scroll':    'Découvrir',

    'histoire.eyebrow': "L'Histoire",
    'histoire.title':   'Zwischen Himmel<br />und Huangpu',
    'histoire.body1':   'Im 58. Stockwerk des Waldorf Astoria verschmelzen zwei Welten: die klassische Präzision der französischen Haute Cuisine und die Tiefe asiatischer Aromenkultur. Panoramafenster rahmen die Skyline Pudongs — die leuchtende Stadt ist das dritte Element jedes Abends.',
    'histoire.body2':   'Executive Chef Anton Voss, in Wien geboren und in Paris verfeinert, trägt seit 12 Jahren einen Michelin-Stern im Revers. Gemeinsam mit Head Chef Lin Wei, einem Sohn Shanghais, entsteht eine Sprache, die weder rein europäisch noch rein asiatisch ist — sondern schlicht <em>ÉCLAT</em>.',
    'histoire.stat1':   'Michelin-Sterne',
    'histoire.stat2':   'Étage',
    'histoire.stat3':   'Weinpositionen',

    'menu.eyebrow':      'La Carte',
    'menu.title':        'Menü ÉCLAT',
    'menu.prix':         'Prix Fixe · ¥2,800 – ¥4,500 p.P. · Weinbegleitung auf Anfrage',
    'menu.amuse.desc':   'Crème fraîche · Dill — zur Begrüßung, inklusive',
    'menu.entree.label': 'Entrée I',
    'menu.entree1.name': 'Kürbisvelouté',
    'menu.entree1.desc': 'Pepitakerne · Schnittlauch · Ingwerschaum',
    'menu.dessert.label':'Dessert',
    'menu.fondant.name': 'Schokoladen-Fondant',
    'menu.fondant.desc': 'Himbeer-Compote · Essbare Blüten · Vanilleeis',
    'menu.wagyu.desc':   'Périgord-Trüffel-Jus · Pommes Soufflées',
    'menu.turbot.name':  'Atlantik-Steinbutt',
    'menu.turbot.desc':  'Beurre blanc · Karamellisierter Fenchel',
    'menu.scallop.desc': 'Yuzu-Vinaigrette · Schwarzer Trüffel',
    'menu.sesame.name':  'Schwarzer Sesam Panna Cotta',
    'menu.sesame.desc':  'Litchi-Sorbet — Asiatische Interpretation',
    'menu.tag.signature':'Signature',
    'menu.tag.chef':     "Chef's Choice",

    'signature.desc': 'Austern auf Eis · Königskrabbenbeine · Gambas<br />Tintenfisch · Thunfisch-Tatar',
    'signature.note': 'Sharing Platter · für den Tisch',

    'equipe.eyebrow':    "L'Équipe",
    'equipe.title':      'Das Küchenteam',
    'equipe.intro':      'Fünf Köche. Fünf Städte. Eine Sprache.',
    'equipe.bauer.role': 'Executive Chef · 2 Michelin-Sterne',
    'equipe.bauer.bio':  'Österreicher, ausgebildet in Paris, 12 Jahre Michelin-Erfahrung. Versteht Sauce als Skulptur.',
    'equipe.lin.role':   'Head Chef',
    'equipe.lin.bio':    'Spezialist für franco-asiatische Fusion. Bringt die Tiefe der Shanghaiküche in europäische Technik.',
    'equipe.amelie.role':'Sous Chef',
    'equipe.amelie.bio': 'Pastry & Fine Dining. Ihre Desserts erzählen Geschichten aus Textur und Temperatur.',
    'equipe.kenji.role': 'Sous Chef',
    'equipe.kenji.bio':  'Meister von Seafood & Fermentation. Jede Zutat wird auf ihre essbare Seele reduziert.',
    'equipe.sofia.role': 'Pâtissier',
    'equipe.sofia.bio':  'Desserts & Petits Fours. Ihre Kreationen sind das letzte Wort — und das lauteste.',

    'res.eyebrow':       'Réservation',
    'res.title':         'Ihren Abend<br />gestalten',
    'res.desc':          'Jeder Tisch im ÉCLAT erzählt eine andere Geschichte. Ob Heiratsantrag mit Skyline-Blick, stilles Geschäftsdinner oder ein Geburtstag, der sich anfühlt wie ein Film — wir richten uns nach Ihrem Anlass.',
    'res.hours.label':   'Öffnungszeiten',
    'res.hours.value':   'Di – Sa · 18:00 – 23:30',
    'res.address.label': 'Adresse',
    'res.address.value': '2 Zhongshan East 1st Road, 58F · Shanghai',
    'res.phone.label':   'Telefon',
    'res.form.title':    'Tisch reservieren',
    'res.form.occasion': 'Anlass',
    'res.form.occasion.placeholder': 'Bitte wählen…',
    'res.form.occ.dinner':    'Dinner',
    'res.form.occ.proposal':  'Proposal ♡',
    'res.form.occ.birthday':  'Geburtstag',
    'res.form.occ.business':  'Business Dinner',
    'res.form.occ.anniversary':'Jubiläum',
    'res.form.occ.private':   'Private Event',
    'res.form.date':     'Datum',
    'res.form.time':     'Uhrzeit',
    'res.form.time.placeholder': '— Uhrzeit —',
    'res.form.guests':   'Gäste',
    'res.form.guests.private': '7+ (Private Dining)',
    'res.form.name':     'Name',
    'res.form.name.ph':  'Ihr Name',
    'res.form.email':    'E-Mail',
    'res.form.notes':    'Besondere Wünsche',
    'res.form.notes.ph': 'Allergien, Sitzplatz-Präferenz, Überraschungen…',
    'res.form.submit':   'Anfrage senden',
    'res.form.note':     'Sie erhalten eine Bestätigung innerhalb von 2 Stunden.',
    'res.success.title': 'Merci.',
    'res.success.body':  'Ihre Anfrage wurde übermittelt. Wir melden uns in Kürze — und freuen uns auf Ihren Abend.',

    'footer.address':  'Waldorf Astoria Shanghai on the Bund<br />2 Zhongshan East 1st Road, 58F<br />Shanghai, China',
    'footer.col1':     'Restaurant',
    'footer.col2':     'Erlebnisse',
    'footer.private':  'Private Dining',
    'footer.wine':     'Wine Cellar',
    'footer.journal':  'Journal',
    'footer.gift':     'Gift Cards',
    'footer.contact':  'Kontakt',
    'footer.copy':     '© 2026 ÉCLAT · Waldorf Astoria Shanghai',
    'footer.michelin': '★★ Michelin · Angestrebt: ★★★',
  },

  en: {
    'nav.histoire':   'Our Story',
    'nav.menu':       'Menu',
    'nav.equipe':     'The Team',
    'nav.cta':        'Reserve',

    'hero.eyebrow':   'Waldorf Astoria Shanghai on the Bund · 58<sup>th</sup> Floor',
    'hero.cta':       'Reserve a Table',
    'hero.scroll':    'Discover',

    'histoire.eyebrow': 'Our Story',
    'histoire.title':   'Between Sky<br />and Huangpu',
    'histoire.body1':   'On the 58th floor of the Waldorf Astoria, two worlds converge: the classical precision of French haute cuisine and the depth of Asian flavour culture. Floor-to-ceiling windows frame the Pudong skyline — the luminous city is the third element of every evening.',
    'histoire.body2':   'Executive Chef Anton Voss, born in Vienna and refined in Paris, has carried a Michelin star for 12 years. Together with Head Chef Lin Wei, a son of Shanghai, a language emerges that is neither purely European nor purely Asian — simply <em>ÉCLAT</em>.',
    'histoire.stat1':   'Michelin Stars',
    'histoire.stat2':   'Floor',
    'histoire.stat3':   'Wine Labels',

    'menu.eyebrow':      'The Menu',
    'menu.title':        'Menu ÉCLAT',
    'menu.prix':         'Prix Fixe · ¥2,800 – ¥4,500 p.p. · Wine pairing on request',
    'menu.amuse.desc':   'Crème fraîche · Dill — a welcome gift, included',
    'menu.entree.label': 'Starter I',
    'menu.entree1.name': 'Pumpkin Velouté',
    'menu.entree1.desc': 'Pepita seeds · Chives · Ginger foam',
    'menu.dessert.label':'Dessert',
    'menu.fondant.name': 'Chocolate Fondant',
    'menu.fondant.desc': 'Raspberry compote · Edible flowers · Vanilla ice cream',
    'menu.wagyu.desc':   'Périgord truffle jus · Pommes soufflées',
    'menu.turbot.name':  'Atlantic Turbot',
    'menu.turbot.desc':  'Beurre blanc · Caramelised fennel',
    'menu.scallop.desc': 'Yuzu vinaigrette · Black truffle',
    'menu.sesame.name':  'Black Sesame Panna Cotta',
    'menu.sesame.desc':  'Lychee sorbet — Asian interpretation',
    'menu.tag.signature':'Signature',
    'menu.tag.chef':     "Chef's Choice",

    'signature.desc': 'Oysters on ice · King crab legs · Gambas<br />Squid · Tuna tartare',
    'signature.note': 'Sharing Platter · for the table',

    'equipe.eyebrow':    'The Team',
    'equipe.title':      'The Kitchen',
    'equipe.intro':      'Five chefs. Five cities. One language.',
    'equipe.bauer.role': 'Executive Chef · 2 Michelin Stars',
    'equipe.bauer.bio':  'Austrian-born, trained in Paris, 12 years of Michelin experience. Understands sauce as sculpture.',
    'equipe.lin.role':   'Head Chef',
    'equipe.lin.bio':    'Specialist in Franco-Asian fusion. Brings the depth of Shanghai cuisine into European technique.',
    'equipe.amelie.role':'Sous Chef',
    'equipe.amelie.bio': 'Pastry & Fine Dining. Her desserts tell stories of texture and temperature.',
    'equipe.kenji.role': 'Sous Chef',
    'equipe.kenji.bio':  'Master of seafood & fermentation. Every ingredient reduced to its edible essence.',
    'equipe.sofia.role': 'Pâtissier',
    'equipe.sofia.bio':  'Desserts & Petits Fours. Her creations have the final word — and the loudest one.',

    'res.eyebrow':       'Reservations',
    'res.title':         'Design<br />Your Evening',
    'res.desc':          'Every table at ÉCLAT tells a different story. Whether a skyline proposal, a quiet business dinner or a birthday that feels like cinema — we shape the evening around your occasion.',
    'res.hours.label':   'Hours',
    'res.hours.value':   'Tue – Sat · 6:00 pm – 11:30 pm',
    'res.address.label': 'Address',
    'res.address.value': '2 Zhongshan East 1st Road, 58F · Shanghai',
    'res.phone.label':   'Phone',
    'res.form.title':    'Reserve a Table',
    'res.form.occasion': 'Occasion',
    'res.form.occasion.placeholder': 'Please select…',
    'res.form.occ.dinner':    'Dinner',
    'res.form.occ.proposal':  'Proposal ♡',
    'res.form.occ.birthday':  'Birthday',
    'res.form.occ.business':  'Business Dinner',
    'res.form.occ.anniversary':'Anniversary',
    'res.form.occ.private':   'Private Event',
    'res.form.date':     'Date',
    'res.form.time':     'Time',
    'res.form.time.placeholder': '— Select time —',
    'res.form.guests':   'Guests',
    'res.form.guests.private': '7+ (Private Dining)',
    'res.form.name':     'Name',
    'res.form.name.ph':  'Your name',
    'res.form.email':    'Email',
    'res.form.notes':    'Special requests',
    'res.form.notes.ph': 'Allergies, seating preference, surprises…',
    'res.form.submit':   'Send request',
    'res.form.note':     'You will receive a confirmation within 2 hours.',
    'res.success.title': 'Merci.',
    'res.success.body':  'Your request has been submitted. We will be in touch shortly — and look forward to your evening.',

    'footer.address':  'Waldorf Astoria Shanghai on the Bund<br />2 Zhongshan East 1st Road, 58F<br />Shanghai, China',
    'footer.col1':     'Restaurant',
    'footer.col2':     'Experiences',
    'footer.private':  'Private Dining',
    'footer.wine':     'Wine Cellar',
    'footer.journal':  'Journal',
    'footer.gift':     'Gift Cards',
    'footer.contact':  'Contact',
    'footer.copy':     '© 2026 ÉCLAT · Waldorf Astoria Shanghai',
    'footer.michelin': '★★ Michelin · Target: ★★★',
  },

  zh: {
    'nav.histoire':   '我们的故事',
    'nav.menu':       '菜单',
    'nav.equipe':     '厨师团队',
    'nav.cta':        '预订',

    'hero.eyebrow':   '上海外滩华尔道夫酒店 · 第58层',
    'hero.cta':       '预订餐桌',
    'hero.scroll':    '探索',

    'histoire.eyebrow': '我们的故事',
    'histoire.title':   '天际与黄浦<br />之间',
    'histoire.body1':   '在华尔道夫酒店第58层，两个世界在此交融：法式高级料理的经典精准与亚洲风味文化的深邃内涵。落地玻璃窗将浦东天际线尽收眼底——璀璨的城市光芒，是每个夜晚不可缺少的第三道佳肴。',
    'histoire.body2':   '行政主厨 Anton Voss 出生于维也纳，在巴黎磨砺技艺，拥有12年米其林经验。他与上海本土主厨 Lin Wei 携手共创一种语言——既非纯粹的欧洲，亦非纯粹的亚洲，而是独一无二的 <em>ÉCLAT</em>。',
    'histoire.stat1':   '米其林星级',
    'histoire.stat2':   '楼层',
    'histoire.stat3':   '酒款',

    'menu.eyebrow':      '菜单',
    'menu.title':        'ÉCLAT 精选菜单',
    'menu.prix':         '固定套餐 · ¥2,800 – ¥4,500 / 位 · 葡萄酒搭配另询',
    'menu.amuse.desc':   '法式酸奶油 · 莳萝 — 欢迎小食，随套餐奉上',
    'menu.entree.label': '前菜一',
    'menu.entree1.name': '南瓜浓汤',
    'menu.entree1.desc': '南瓜籽 · 细香葱 · 姜泡沫',
    'menu.dessert.label':'甜点',
    'menu.fondant.name': '巧克力熔岩蛋糕',
    'menu.fondant.desc': '覆盆子果酱 · 可食用花卉 · 香草冰淇淋',
    'menu.wagyu.desc':   '佩里戈尔松露汁 · 蓬松薯片',
    'menu.turbot.name':  '大西洋菱鲆',
    'menu.turbot.desc':  '白黄油酱汁 · 焦糖茴香',
    'menu.scallop.desc': '柚子油醋汁 · 黑松露',
    'menu.sesame.name':  '黑芝麻奶冻',
    'menu.sesame.desc':  '荔枝雪芭 — 亚洲风味诠释',
    'menu.tag.signature':'招牌',
    'menu.tag.chef':     '主厨精选',

    'signature.desc': '冰镇生蚝 · 帝王蟹腿 · 明虾<br />鱿鱼 · 金枪鱼他他',
    'signature.note': '分享拼盘 · 全桌共享',

    'equipe.eyebrow':    '厨师团队',
    'equipe.title':      '主厨阵容',
    'equipe.intro':      '五位主厨。五座城市。一种语言。',
    'equipe.bauer.role': '行政主厨 · 米其林二星',
    'equipe.bauer.bio':  '奥地利人，巴黎深造，拥有12年米其林经验。将酱汁理解为一种雕塑艺术。',
    'equipe.lin.role':   '主厨',
    'equipe.lin.bio':    '法亚融合料理专家，将上海料理的深邃底蕴融入欧洲烹饪技艺。',
    'equipe.amelie.role':'副主厨',
    'equipe.amelie.bio': '擅长甜点与精致料理。她的甜点用口感与温度讲述故事。',
    'equipe.kenji.role': '副主厨',
    'equipe.kenji.bio':  '海鲜与发酵工艺大师。每一种食材，都被提炼至可食用的灵魂。',
    'equipe.sofia.role': '糕点主厨',
    'equipe.sofia.bio':  '甜点与精致小食。她的作品是最后一个字——也是最响亮的一个。',

    'res.eyebrow':       '预订',
    'res.title':         '为您定制<br />专属夜晚',
    'res.desc':          'ÉCLAT 的每一张餐桌，都承载着一段不同的故事。无论是俯瞰天际的求婚之夜、低调优雅的商务晚宴，还是如电影般难忘的生日庆典——我们将一切围绕您的心意而生。',
    'res.hours.label':   '营业时间',
    'res.hours.value':   '周二 – 周六 · 18:00 – 23:30',
    'res.address.label': '地址',
    'res.address.value': '中山东一路2号 58楼 · 上海',
    'res.phone.label':   '电话',
    'res.form.title':    '预订餐桌',
    'res.form.occasion': '就餐场合',
    'res.form.occasion.placeholder': '请选择…',
    'res.form.occ.dinner':    '晚餐',
    'res.form.occ.proposal':  '求婚 ♡',
    'res.form.occ.birthday':  '生日庆典',
    'res.form.occ.business':  '商务晚宴',
    'res.form.occ.anniversary':'周年纪念',
    'res.form.occ.private':   '私人活动',
    'res.form.date':     '日期',
    'res.form.time':     '时间',
    'res.form.time.placeholder': '— 选择时间 —',
    'res.form.guests':   '用餐人数',
    'res.form.guests.private': '7位以上（私人包厢）',
    'res.form.name':     '姓名',
    'res.form.name.ph':  '您的姓名',
    'res.form.email':    '电子邮件',
    'res.form.notes':    '特别要求',
    'res.form.notes.ph': '过敏信息、座位偏好、特别安排…',
    'res.form.submit':   '发送预订申请',
    'res.form.note':     '我们将在2小时内确认您的预订。',
    'res.success.title': '感谢您。',
    'res.success.body':  '您的预订申请已提交。我们将尽快与您联系——期待与您共度美好夜晚。',

    'footer.address':  '上海外滩华尔道夫酒店<br />中山东一路2号 58楼<br />上海，中国',
    'footer.col1':     '餐厅',
    'footer.col2':     '体验',
    'footer.private':  '私人包厢',
    'footer.wine':     '酒窖',
    'footer.journal':  '美食日志',
    'footer.gift':     '礼品卡',
    'footer.contact':  '联系我们',
    'footer.copy':     '© 2026 ÉCLAT · 上海外滩华尔道夫',
    'footer.michelin': '★★ 米其林 · 目标: ★★★',
  },
};

/* ─── APPLY LANGUAGE ────────────────────────────────────────────────────── */
function applyLang(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang;

  // text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] != null) el.textContent = t[key];
  });

  // innerHTML (for <br>, <em>, <sup> etc.)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (t[key] != null) el.innerHTML = t[key];
  });

  // placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] != null) el.placeholder = t[key];
  });

  // select options
  document.querySelectorAll('[data-i18n-opt]').forEach(el => {
    const key = el.dataset.i18nOpt;
    if (t[key] != null) el.textContent = t[key];
  });

  // update active button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('eclat-lang', lang);
}

/* ─── LANG SWITCHER INIT ────────────────────────────────────────────────── */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

const savedLang = localStorage.getItem('eclat-lang') || 'de';
applyLang(savedLang);

/* ─── NAV SCROLL ────────────────────────────────────────────────────────── */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ─── MOBILE NAV BURGER ─────────────────────────────────────────────────── */
const burger = document.getElementById('burger');
const navLinks = document.querySelector('.nav__links');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  nav.classList.toggle('menu-open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    nav.classList.remove('menu-open');
  });
});

/* ─── HERO KEN BURNS ─────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('loaded');
});

/* ─── SCROLL REVEAL ─────────────────────────────────────────────────────── */
const revealTargets = [
  '.histoire__text', '.histoire__image-col', '.histoire__stats',
  '.menu-category', '.dish-card', '.menu-item',
  '.signature-banner__content',
  '.team-card',
  '.reservation__text', '.reservation__form-wrap',
  '.footer__brand', '.footer__links-col', '.footer__contact',
];

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
    observer.observe(el);
  });
});

/* ─── RESERVATION FORM ──────────────────────────────────────────────────── */
const form = document.getElementById('reservationForm');
const success = document.getElementById('reservationSuccess');

if (form) {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('date').setAttribute('min', today);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = ['occasion', 'date', 'time', 'name', 'email'];
    let valid = true;

    required.forEach(id => {
      const el = document.getElementById(id);
      if (!el.value.trim()) {
        el.style.borderColor = 'rgba(200, 80, 80, 0.6)';
        valid = false;
      } else {
        el.style.borderColor = '';
      }
    });

    if (!valid) return;

    form.style.opacity = '0';
    form.style.transition = 'opacity 0.4s';
    setTimeout(() => {
      form.hidden = true;
      success.hidden = false;
      success.style.opacity = '0';
      success.style.transition = 'opacity 0.6s';
      requestAnimationFrame(() => { success.style.opacity = '1'; });
    }, 400);
  });
}

/* ─── PARALLAX SIGNATURE BANNER ─────────────────────────────────────────── */
const bannerImg = document.querySelector('.signature-banner__img');

if (bannerImg && window.matchMedia('(min-width: 769px)').matches) {
  window.addEventListener('scroll', () => {
    const banner = document.querySelector('.signature-banner');
    const rect = banner.getBoundingClientRect();
    const progress = -rect.top / (window.innerHeight + rect.height);
    bannerImg.style.transform = `translateY(${progress * 60}px)`;
  }, { passive: true });
}
