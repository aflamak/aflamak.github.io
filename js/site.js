/* Aflamak site: language switch (English default, full RTL Arabic), reveal-on-scroll, how-it-works demo, screenshot tour, FAQ, version badge. No dependencies. */
(function () {
  'use strict';
  var doc = document.documentElement;
  window.__aflamakReady = true;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var STORE = 'aflamak-site-lang';
  var REPO = 'A7MAD17400/aflamak';

  /* ---------- Arabic copy (Egyptian). English lives in the HTML. ---------- */
  var AR = {
    skip: 'روح للمحتوى',
    brand: 'أفلامك',
    nav_how: 'بيشتغل إزاي', nav_features: 'المميزات', nav_tour: 'جولة', nav_privacy: 'الخصوصية', nav_faq: 'أسئلة', nav_download: 'حمّل',
    download_win: 'حمّل أفلامك لويندوز',
    logo_alt: 'أفلامك',
    kicker: 'مجاني لويندوز',
    h1: 'فولدر أفلامك، بقى مكتبة بجد',
    sub: 'برنامج مجاني لويندوز بيتعرّف على أفلامك، ويجيب البوستر والمعلومات والتقييم، ويرتّب الملفات في فولدرات نضيفة، ويساعدك تختار هتتفرج على إيه الليلة. بالعربي أو بالإنجليزي.',
    dl_win: 'حمّل لويندوز', view_gh: 'شوفه على GitHub',
    req_short: 'ويندوز 10 أو 11 · 64 بت · مجاني',
    fx_alt: 'فولدرات تحميلات متلخبطة بتتحول لبوسترات أفلام نضيفة',
    how_h: 'بيشتغل إزاي', how_lead: 'تلات خطوات، ومفيش حاجة بتتحرك من غير موافقتك.',
    s1_t: 'اختار الفولدر', s1_d: 'اختار الفولدر اللي فيه أفلامك، حتى لو فولدر تحميلات متلخبط.',
    s2_t: 'بيتعرّف على أفلامك', s2_d: 'من أسامي زي <code>Dune.2021.1080p.WEB-DL.mkv</code> بيلاقي الفيلم والسنة الصح، ويضيف البوستر والنوع والمدة والقصة والتقييم.',
    s3_t: 'بيرتّبهم', s3_d: 'بتشوف الخطة كلها الأول. الأفلام بتتنقل لفولدرات نضيفة بأسامي نضيفة، وأي نقل تقدر ترجّعه.',
    demo_alt: 'مثال متحرك: أسامي ملفات متلخبطة بتبقى أسامي أفلام نضيفة بالبوستر، وبعدين بتتنقل للأقسام',
    demo_dl: 'التحميلات', demo_lib: 'مكتبتك',
    sec_world: 'إنجليزي وعالمي', sec_anime: 'أنمي', sec_world2: 'إنجليزي وعالمي', sec_asia: 'كوري وآسيوي',
    feat_h: 'كل اللي كان ناقص فولدر أفلامك',
    f1_t: 'بيعرف أفلامك', f1_d: 'بيلاقي الفيلم والسنة الصح حتى من أسامي زي <code>Dune.2021.1080p.WEB-DL.mkv</code>، وبعدين يضيف البوستر والمعلومات والتقييم.',
    f2_t: 'بيرتّب لك', f2_d: 'بيقسّم أفلامك في فولدرات حسب اللغة والنوع، بأسامي نضيفة. بتوافق على الخطة الأول، وأي نقل تقدر ترجّعه.',
    f3_t: 'تقييمات Letterboxd', f3_d: 'تقييمات Letterboxd لمكتبتك كلها، حتى الأفلام اللي لسه نازلة جديد.',
    f4_t: 'اختار بسرعة', f4_d: 'فلتر بالنوع واللغة والسنة والمدة والنجوم، أو سيب «سهرة الليلة» تختار لك.',
    f5_t: 'استكمل', f5_d: 'شغّل في VLC وكمّل من نفس المكان اللي وقفت عنده.',
    f6_t: 'الترجمة', f6_d: 'بيستخدم الترجمات اللي جنب أفلامك، ويدوّر على غيرها بمفتاح OpenSubtitles المجاني.',
    f7_t: 'اتفرج على جهاز تاني', f7_d: 'ابعت الفيلم وترجمته لأي جهاز على نفس الواي فاي.',
    f8_t: 'قوايم وإحصائيات ونسخة احتياطية', f8_d: 'اعمل قوايمك الخاصة، وشوف إحصائيات مكتبتك، ولاقي المتكرر، واحفظ نسخة احتياطية من كل حاجة.',
    f9_t: 'الأفلام العربي بأساميها العربي', f9_d: 'في البرنامج وعلى الهارد، والبحث بيلاقيها بالعربي أو الإنجليزي.',
    tour_h: 'شوفه شغّال', tour_lead: 'لفّة سريعة جوه البرنامج.',
    tab_library: 'المكتبة', tab_film: 'صفحة الفيلم', tab_context: 'كليك يمين', tab_filters: 'الفلاتر والنجوم', tab_tonight: 'سهرة الليلة', tab_stats: 'الإحصائيات', tab_settings: 'الإعدادات',
    alt_library: 'مكتبة أفلامك بالعربي: بانر وشبكة بوسترات', alt_film: 'صفحة فيلم Dune: Part Two فيها القصة والتقييم وزرار استكمال',
    alt_filters: 'فلتر النجوم مفتوح فوق شبكة الأفلام', alt_tonight: 'شاشة سهرة الليلة بتقترح أفلام', alt_stats: 'إحصائيات المكتبة: النوع والعقود والمشاهدة', alt_settings: 'إعدادات الشكل: الثيمات وحجم البوستر',
    cap_library_t: 'مكتبتك كلها قدامك', cap_library_d: 'كل فيلم بالبوستر بتاعه، وبانر بيتغيّر بالأفلام الجديدة. اختار القسم من القايمة الجانبية، أو دوّر بـ Ctrl K.',
    alt_context: 'قايمة الكليك اليمين على فيلم: شغّله، علّم إنك اتفرجت عليه، ضيفه لقايمة، انقله لقسم تاني',
    cap_context_t: 'كليك يمين', cap_context_d: 'كليك يمين على أي فيلم وهتلاقي الحاجات السريعة: شغّله، علّم إنك اتفرجت عليه، ضيفه لقايمة، انقله لقسم تاني وغيرهم.',
    cap_film_t: 'صفحة الفيلم', cap_film_d: 'القصة والتقييم والمدة وأفلام شبهه عندك، وزرار «كمّل» اللي بيرجّعك لمكان ما وقفت.',
    cap_filters_t: 'الفلاتر والنجوم', cap_filters_d: 'اسحب على عدد النجوم، وامزجه مع النوع واللغة والسنة والمدة. وأي خلطة تقدر تحفظها كقايمة ذكية.',
    cap_tonight_t: 'سهرة الليلة', cap_tonight_d: 'قوله معاك وقت قد إيه ومزاجك إيه، وهو يقترح عليك من أفلامك.',
    cap_stats_t: 'إحصائيات المكتبة', cap_stats_d: 'اللي اتفرجت عليه والساعات والأنواع والعقود وحجم مكتبتك في نظرة واحدة.',
    cap_settings_t: 'الإعدادات', cap_settings_d: 'الثيمات وحجم البوستر والمشغّل ومصدر التقييم وغيرهم، وكلها بتتغيّر على طول.',
    lang_h: 'بالعربي وبالإنجليزي', lang_lead: 'اختار اللغة وانت بتسطّب وغيّرها في أي وقت من الإعدادات. كل شاشة ليها نسخة عربي كاملة من اليمين للشمال، بنفس الشكل.',
    alt_duo_en: 'المكتبة بالواجهة الإنجليزي', alt_duo_ar: 'المكتبة بالواجهة العربي',
    lang_note: 'وأول ما تفتح البرنامج فيه جولة قصيرة تعرّفك عليه.',
    priv_h: 'خصوصيتك محفوظة', priv_lead: 'من غير حسابات، ومن غير تتبّع، ومن غير نسخة من مكتبتك على النت.',
    p1_t: 'على جهازك', p1_d: 'مكتبتك وقوايمك ومكان ما وقفت في كل فيلم وإعداداتك، كلها بتفضل على جهازك.',
    p2_t: 'مفتاح متشفّر', p2_d: 'مفتاح OpenSubtitles لو ضفته بيتحفظ متشفّر على جهازك.',
    p3_t: 'النت بس عند الحاجة', p3_d: 'البرنامج بيدخل على النت بس عشان يجيب بيانات الأفلام (المعلومات والبوسترات والتقييمات والترجمة) ويشوف لو فيه تحديث.',
    dl_h: 'حمّل أفلامك',
    dl1: 'شغّل المثبّت واختار عربي أو إنجليزي.',
    dl2: 'دوس <strong>اختار فولدر أفلامك</strong> واختار الفولدر اللي فيه أفلامك.',
    dl3: 'سيب <strong>الترتيب</strong> شغال لو عايز ملفاتك تترتّب (هتشوف معاينة الأول)، أو اقفله لو عايز تتصفح الفولدر زي ما هو.',
    dl_win2: 'حمّل لويندوز (64 بت)',
    upd: 'للتحديث، اقفل أفلامك خالص (حتى من جنب الساعة) وسطّب النسخة الجديدة فوقه، ومكتبتك وإعداداتك هتفضل زي ما هي.',
    req1: 'ويندوز 10 أو 11، 64 بت.',
    req2: 'يُفضّل تنزّل <a class="link" href="https://www.videolan.org/vlc/">VLC</a>، معاه الترجمة والاستكمال بيشتغلوا أحسن.',
    warn: '<strong>عن تحذير ويندوز.</strong> المثبّت لسه مش موقّع رقميًا، فممكن ويندوز يقولك "Windows protected your PC" أو "Unknown publisher". دوس <strong>More info</strong> وبعدين <strong>Run anyway</strong>. ونزّله من الصفحة دي أو من صفحة الإصدارات على GitHub بس. ولو <strong>Windows Security</strong> كتب اسم فيروس أو عزل الملف، ما تشغّلوش، وابعتلنا الرسالة في <a class="link" href="https://github.com/A7MAD17400/aflamak/issues">Issues</a>.',
    faq_h: 'أسئلة شائعة',
    q1: 'هيحرّك أو يمسح ملفاتي؟', a1: 'مبيحرّكش أي فيلم إلا لما توافق على الخطة، وأي نقل تقدر ترجّعه من سجل العمليات. ومبيمسحش ملفاتك أبدًا. الفولدرات اللي بتفضى بعد الترتيب بس هي اللي بتتشال، والمتكرر بيروح سلة المهملات لو انت طلبت ده بس.',
    q2: 'فيلم اتعرّف غلط.', a2: 'افتحه واختار الفيلم الصح من الاقتراحات.',
    q3: 'فيلم في فولدر غلط.', a3: 'دوس عليه كليك يمين واختار <b>انقل لقسم تاني</b>، وترجماته هتتنقل معاه.',
    q4: 'أقدر أتصفح من غير ترتيب؟', a4: 'أيوه، اقفل الترتيب وانت بتضيف الفولدر.',
    q5: 'بياناتي فين؟', a5: 'في فولدر المستخدم بتاعك على ويندوز (AppData). لو شلت البرنامج بتفضل موجودة، ولما تسطّبه تاني كل حاجة بترجع.',
    q6: 'لقيت مشكلة أو عندك فكرة؟', a6: '<a class="link" href="https://github.com/A7MAD17400/aflamak/issues/new">ابعتها هنا</a>، أو من <b>بلّغ عن مشكلة</b> جوه البرنامج.',
    foot_about: 'برنامج مجاني لويندوز بيحوّل فولدر الأفلام لمكتبة بجد.',
    foot_links: 'روابط', l_gh: 'GitHub', l_rel: 'آخر إصدار', l_issues: 'بلّغ عن مشكلة أو ابعت فكرة',
    foot_credits: 'المصادر',
    c1: 'تقييمات Letterboxd: بيانات منشورة من Titouan Mokrani (<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>)، وتقييمات الأفلام الجديدة من <a href="https://letterboxd.com">Letterboxd</a>.',
    c2: 'معلومات الأفلام من IMDb و Cinemeta، وتفاصيل إضافية والأسامي العربي من <a href="https://www.wikidata.org">Wikidata</a>.',
    c3: 'الترجمة من <a href="https://www.opensubtitles.com">OpenSubtitles</a>.',
    fine: 'بوسترات الأفلام والصور اللي في اللقطات بتاعة أصحابها. أفلامك مشروع مستقل وملوش علاقة بـ Letterboxd أو IMDb أو Wikidata أو OpenSubtitles. خط Jost من Owen Earl، رخصة SIL Open Font.',
    page_title: 'أفلامك: فولدر أفلامك، بقى مكتبة بجد',
    page_desc: 'أفلامك برنامج مجاني لويندوز بيتعرّف على أفلامك، ويجيب البوستر والمعلومات والتقييم، ويرتّب الملفات في فولدرات نضيفة، ويساعدك تختار هتتفرج على إيه الليلة. بالعربي أو بالإنجليزي.',
    ver_prefix: 'آخر إصدار'
  };
  var EN_EXTRA = { page_title: document.title, page_desc: ($('meta[name="description"]') || {}).content || '', ver_prefix: 'Latest version', alt_duo_en: 'The library in the English interface', alt_duo_ar: 'The library in the Arabic interface',
    f9_t: '', f9_d: '' };

  /* Capture the English text already in the page so we can switch back without a second dictionary. */
  var EN = {};
  $$('[data-k]').forEach(function (el) { var k = el.getAttribute('data-k'); if (!(k in EN)) EN[k] = el.innerHTML; });
  $$('[data-k-attr]').forEach(function (el) {
    el.getAttribute('data-k-attr').split(';').forEach(function (pair) {
      var p = pair.split(':'); if (p.length < 2 || p[1] in EN) return; EN[p[1]] = el.getAttribute(p[0]) || '';
    });
  });
  Object.keys(EN_EXTRA).forEach(function (k) { if (!EN[k]) EN[k] = EN_EXTRA[k]; });
  // English alt for the logo (Arabic wordmark) and the tour pieces.
  EN.logo_alt = 'Aflamak logo'; EN.download_win = 'Download Aflamak for Windows';
  var CAP_EN = {
    library: ['Your whole library at a glance', 'Every film as a poster, with a banner for what\'s new. Pick a section in the sidebar, or press Ctrl K to search.'],
    film: ['The film page', 'Synopsis, rating, runtime, similar films you already have, and a Resume button that picks up where you stopped.'],
    context: ['Right-click menu', 'Right-click any film for quick actions: play, mark watched, add to a list, move it and more.'],
    filters: ['Filters and stars', 'Slide to a star rating and combine it with genre, language, year and length. Save any mix as a smart list.'],
    tonight: ["Tonight's pick", 'Tell it how much time you have and what mood you are in, and it suggests films from your own library.'],
    stats: ['Library stats', 'What you watched, hours, genres, decades and the size of your library at a glance.'],
    settings: ['Settings', 'Themes, poster size, player, rating source and more, applied right away.']
  };
  EN.cap_library_t = CAP_EN.library[0]; EN.cap_library_d = CAP_EN.library[1];
  Object.keys(CAP_EN).forEach(function (n) { EN['cap_' + n + '_t'] = CAP_EN[n][0]; EN['cap_' + n + '_d'] = CAP_EN[n][1]; });
  EN.alt_library = 'The Aflamak library: a banner and a grid of posters';
  EN.alt_film = 'The film page for Dune: Part Two with synopsis, rating and a Resume button';
  EN.alt_context = 'The right-click menu on a film card with play, watched, favorite, add to list and move actions';
  EN.alt_filters = 'The star rating filter open above the film grid';
  EN.alt_tonight = "Tonight's pick suggesting three films";
  EN.alt_stats = 'Library stats: genres, decades and what you watched';
  EN.alt_settings = 'Appearance settings with themes and poster size';
  EN.fx_alt = 'Messy download folders that turn into clean film posters';
  EN.demo_alt = 'Animated example: messy file names turn into clean film names with posters, then move into sections';

  var lang = 'en';
  var FALLBACK = 'v1.21.6', version = FALLBACK;

  function t(k) { var d = lang === 'ar' ? AR : EN; return (k in d) ? d[k] : (EN[k] || ''); }

  function paintVersion() {
    var b = $('#ver'); if (!b) return;
    $('#ver-text').innerHTML = t('ver_prefix') + ' <bdi dir="ltr">' + version.replace(/[^0-9a-zA-Z.+-]/g, '') + '</bdi>';
    b.hidden = false;
  }

  function setLang(next, persist) {
    lang = next === 'ar' ? 'ar' : 'en';
    doc.lang = lang; doc.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-k]').forEach(function (el) { var k = el.getAttribute('data-k'); var v = t(k); if (v !== undefined && !(el.dataset.only && v === '')) el.innerHTML = v; });
    $$('[data-k-attr]').forEach(function (el) {
      el.getAttribute('data-k-attr').split(';').forEach(function (pair) { var p = pair.split(':'); if (p.length > 1) el.setAttribute(p[0], t(p[1])); });
    });
    $$('[data-shot]').forEach(function (img) { img.src = 'assets/img/' + lang + '-' + img.getAttribute('data-shot') + '.webp'; });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.title = t('page_title');
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', t('page_desc'));
    var feats = $('#feats'); if (feats) feats.setAttribute('data-count', lang === 'ar' ? '9' : '8');
    splitHero();
    fxLang();
    paintVersion();
    setCaption(currentTab, true);
    if (persist) { try { localStorage.setItem(STORE, lang); } catch (e) {} }
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    var items = $$('.rv');
    if (reduce.matches || !('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- hero: headline words (re-split after every language change) ---------- */
  function splitHero() {
    var h = $('.hero h1'); if (!h) return;
    var words = h.textContent.trim().split(/\s+/), n = words.length, hlFrom = Math.max(0, n - 2), hl = null;
    h.textContent = '';
    words.forEach(function (w, i) {
      if (i === hlFrom) { hl = document.createElement('span'); hl.className = 'hl'; hl.setAttribute('data-t', words.slice(hlFrom).join(' ')); h.appendChild(hl); }
      var s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--w', i); s.textContent = w;
      (hl || h).appendChild(s);
      if (i < n - 1) (i >= hlFrom ? hl : h).appendChild(document.createTextNode(' '));
    });
    h.classList.add('split');
  }

  /* ---------- hero: messy download folders -> real library ---------- */
  var fxBtns = [];
  function fxLang() {
    fxBtns.forEach(function (b) {
      var ttl = b.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en'), year = $('small', b).textContent, messy = $('.fx-lm', b).textContent;
      $('.fx-lc b', b).textContent = ttl;
      b.setAttribute('aria-label', (lang === 'ar' ? 'فولدر ' : 'Folder ') + messy + (lang === 'ar' ? '، اضغط تشوف ' : ': show ') + ttl + ', ' + year);
    });
  }
  function heroFx() {
    var stage = $('#fx-stage'), box = $('#fx'); if (!stage) return;
    fxBtns = $$('.fx-btn', stage); fxLang();
    if (reduce.matches) return; /* CSS already shows the finished posters */
    var cur = null, curBy = '', visible = true, timer = 0, idleAt = 0, order = [], oi = 0;
    var IDLE = 3200, HOLD = 2800, GAP = 900;
    function show(b, by) { if (cur && cur !== b) cur.classList.remove('is-on'); cur = b; curBy = by; b.classList.add('is-on'); }
    function hide(b) { b.classList.remove('is-on'); if (cur === b) { cur = null; curBy = ''; } }
    function shuffle() { order = fxBtns.map(function (_, i) { return i; }); for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; } oi = 0; }
    function schedule(ms) { clearTimeout(timer); timer = setTimeout(step, ms); }
    function step() {
      if (!visible || document.hidden) return; /* resumes from setVisible */
      if (curBy === 'user') { schedule(IDLE); return; }
      var wait = IDLE - (Date.now() - idleAt);
      if (wait > 0) { schedule(wait + 50); return; }
      if (cur) { hide(cur); schedule(GAP); return; }
      if (oi >= order.length) shuffle();
      show(fxBtns[order[oi++]], 'auto'); schedule(HOLD);
    }
    function user(b, on) { idleAt = Date.now(); if (on) show(b, 'user'); else hide(b); schedule(IDLE + 400); }
    fxBtns.forEach(function (b) {
      b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') user(b, true); });
      b.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') user(b, false); });
      b.addEventListener('focus', function () { user(b, true); });
      b.addEventListener('blur', function () { user(b, false); });
      /* touch: tap toggles */
      b.addEventListener('click', function () { if (b.classList.contains('is-on') && curBy === 'user' && !b.matches(':hover, :focus')) user(b, false); else if (!b.classList.contains('is-on') || curBy !== 'user') user(b, true); });
    });
    function boxVisible() { var r = box.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }
    function setVisible(v) {
      visible = v && !document.hidden;
      if (!visible) { clearTimeout(timer); if (curBy === 'auto' && cur) hide(cur); }
      else { idleAt = Date.now() - IDLE + 800; schedule(900); }
    }
    shuffle(); idleAt = Date.now() - IDLE + 1400;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { setVisible(en[0].isIntersecting); }, { threshold: .25 }).observe(box);
    document.addEventListener('visibilitychange', function () { setVisible(boxVisible()); });
    schedule(2600);
  }

  /* ---------- how it works: three phases, auto-play while visible ---------- */
  function how() {
    var box = $('#how-box'), demo = $('#demo'); if (!box || !demo) return;
    var steps = $$('.step', box);
    var phase = 0, timer = 0, visible = false, held = false, DUR = 3400;
    box.style.setProperty('--dur', DUR + 'ms');
    function sizeScan() { demo.style.setProperty('--scan-h', ($('.rows', demo).offsetHeight - 2) + 'px'); }
    function show(n, restartBar) {
      phase = (n + 3) % 3;
      demo.setAttribute('data-phase', String(phase));
      steps.forEach(function (s, i) { s.setAttribute('aria-pressed', String(i === phase)); });
      if (restartBar) box.setAttribute('data-bar', box.getAttribute('data-bar') === 'a' ? 'b' : 'a');
    }
    function tick() { clearTimeout(timer); if (reduce.matches || held || !visible) return; timer = setTimeout(function () { show(phase + 1, true); tick(); }, phase === 2 ? DUR + 1200 : DUR); }
    function pause(on) { held = on; box.classList.toggle('paused', on || reduce.matches); if (on) clearTimeout(timer); else { show(phase, true); tick(); } }
    steps.forEach(function (s, i) {
      s.addEventListener('click', function () { clearTimeout(timer); held = true; box.classList.add('paused'); show(i); });
    });
    $$('.step', box).concat([demo]).forEach(function (el) {
      el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !box.classList.contains('paused')) { held = true; clearTimeout(timer); box.classList.add('paused'); box.dataset.hover = '1'; } });
    });
    box.addEventListener('pointerleave', function (e) { if (box.dataset.hover) { delete box.dataset.hover; held = false; box.classList.remove('paused'); show(phase, true); tick(); } });
    if (reduce.matches) box.classList.add('paused');
    sizeScan(); window.addEventListener('resize', sizeScan);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible) { sizeScan(); if (!held) { show(0, true); tick(); } } else clearTimeout(timer);
      }, { threshold: 0.35 }).observe(demo);
    } else { visible = true; tick(); }
  }

  /* ---------- screenshot tour ---------- */
  var currentTab = 'library';
  var capBox = null;
  function setCaption(name, instant) {
    capBox = capBox || $('#caption'); if (!capBox) return;
    var apply = function () { $('#cap-t').innerHTML = t('cap_' + name + '_t'); $('#cap-d').innerHTML = t('cap_' + name + '_d'); $('#cap-t').setAttribute('data-k', 'cap_' + name + '_t'); $('#cap-d').setAttribute('data-k', 'cap_' + name + '_d'); };
    if (instant || reduce.matches) { apply(); return; }
    capBox.classList.add('swap');
    setTimeout(function () { apply(); capBox.classList.remove('swap'); }, 200);
  }
  function tour() {
    var tabs = $$('.tab'), panel = $('#tourpanel'); if (!tabs.length) return;
    function select(name, focus) {
      currentTab = name;
      tabs.forEach(function (b) {
        var on = b.getAttribute('data-tab') === name;
        b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
        if (on) { panel.setAttribute('aria-labelledby', b.id); if (focus) b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce.matches ? 'auto' : 'smooth' }); }
      });
      $$('.shot').forEach(function (img) { img.classList.toggle('on', img.getAttribute('data-shot') === name); });
      setCaption(name);
    }
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { select(b.getAttribute('data-tab')); });
      b.addEventListener('keydown', function (e) {
        var rtl = doc.dir === 'rtl', n = tabs.length, to = -1;
        if (e.key === 'ArrowRight') to = (i + (rtl ? -1 : 1) + n) % n;
        else if (e.key === 'ArrowLeft') to = (i + (rtl ? 1 : -1) + n) % n;
        else if (e.key === 'Home') to = 0; else if (e.key === 'End') to = n - 1;
        if (to > -1) { e.preventDefault(); select(tabs[to].getAttribute('data-tab'), true); }
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  function faq() {
    $$('.qa').forEach(function (qa) {
      var b = $('button', qa);
      b.addEventListener('click', function () {
        var open = !qa.classList.contains('open');
        qa.classList.toggle('open', open); b.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* ---------- version badge: fallback text is in the HTML, the live GitHub release replaces it ---------- */
  function cmp(a, b) {
    var x = String(a).replace(/^v/i, '').split('.'), y = String(b).replace(/^v/i, '').split('.');
    for (var i = 0; i < 4; i++) { var d = (parseInt(x[i], 10) || 0) - (parseInt(y[i], 10) || 0); if (d) return d; }
    return 0;
  }
  function fetchVersion() {
    if (!('fetch' in window)) return;
    var key = 'aflamak-site-ver', ok = /^v?\d+(\.\d+){1,3}([-+.][0-9A-Za-z.]+)?$/;
    function use(v) { v = String(v || '').trim(); if (!ok.test(v)) return false; version = /^v/i.test(v) ? v : 'v' + v; paintVersion(); return true; }
    /* a cached value is only a quick first paint (10 min, never older than the fallback); the network answer always wins */
    try { var c = JSON.parse(sessionStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < 6e5 && cmp(c.v, FALLBACK) >= 0) use(c.v); } catch (e) {}
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 8000);
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { cache: 'no-cache', headers: { Accept: 'application/vnd.github+json' }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) { if (j && use(j.tag_name)) { try { sessionStorage.setItem(key, JSON.stringify({ v: version, t: Date.now() })); } catch (e) {} } })
      .catch(function () {})
      .then(function () { clearTimeout(to); });
  }

  /* ---------- init ---------- */
  function start() {
    var want = 'en';
    try { var q = new URLSearchParams(location.search).get('lang'); if (q === 'ar' || q === 'en') want = q; else { var s = localStorage.getItem(STORE); if (s === 'ar' || s === 'en') want = s; } } catch (e) {}
    $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); }); });
    setLang(want, false);
    reveal(); heroFx(); how(); tour(); faq(); fetchVersion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
