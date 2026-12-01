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
    alt_hero: 'مكتبة أفلامك: بانر فيلم Dune: Part Two فوق شبكة بوسترات',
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
    ver_prefix: 'آخر إصدار',
    shuffle: 'اخلطهم'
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
  EN.alt_hero = 'The Aflamak film library: a Dune: Part Two banner above a grid of posters';
  EN.demo_alt = 'Animated example: messy file names turn into clean film names with posters, then move into sections';

  var lang = 'en';
  var version = null;

  function t(k) { var d = lang === 'ar' ? AR : EN; return (k in d) ? d[k] : (EN[k] || ''); }

  function paintVersion() {
    var b = $('#ver'); if (!b) return;
    if (!version) { b.hidden = true; return; }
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

  /* ---------- hero: messy pile -> neat library, pointer light ---------- */
  function heroField() {
    var pf = $('#pf'), grid = $('#pf-grid'), spot = $('#pf-spot'), hero = $('#top'), btn = $('#pf-shuffle');
    if (!pf || !grid || !hero) return;
    var N = 24, items = [], cols = 0, rows = 0, W = 0, H = 0, geo = [], iw = 0, ih = 0, gap = 12;
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    var visible = true, token = 0, timer = 0, raf = 0, active = false, first = true;
    var tx = 0, ty = 0, sx = 0, sy = 0;
    function src(i) { var k = ((i * 7) % N) + 1; return 'assets/img/hero/h' + (k < 10 ? '0' : '') + k + '.webp'; }

    function layout() {
      var w = pf.clientWidth, h = pf.clientHeight; if (!w || !h) return false;
      var pw = w < 520 ? 80 : w < 900 ? 104 : 150, g = w < 520 ? 8 : 12;
      var c = Math.max(3, Math.floor((w + g) / (pw + g)));
      var cw = (w - g * (c - 1)) / c, r = Math.max(2, Math.ceil((h + g) / (cw * 1.5 + g)));
      var changed = c !== cols || r !== rows || w !== W || h !== H;
      cols = c; rows = r; W = w; H = h; iw = cw; ih = cw * 1.5; gap = g;
      grid.style.setProperty('--c', c); grid.style.setProperty('--g', g + 'px');
      while (items.length < c * r) {
        var i = items.length, el = document.createElement('div'), im = new Image();
        el.className = 'pf-i'; el.setAttribute('data-z', rnd() < .3 ? 0 : rnd() < .55 ? 1 : 2);
        im.alt = ''; im.decoding = 'async'; im.draggable = false; im.src = src(i);
        el.appendChild(im); grid.appendChild(el); items.push(el);
      }
      while (items.length > c * r) grid.removeChild(items.pop());
      if (changed) { scatter(); delays(); measure(); }
      return changed;
    }
    function measure() { geo = items.map(function (el) { return { x: el.offsetLeft + el.offsetWidth / 2, y: el.offsetTop + el.offsetHeight / 2 }; }); }
    function scatter() {
      var px = W / 2 + (Math.random() - .5) * W * .25, py = H * .46 + (Math.random() - .5) * H * .2;
      var top = (H - rows * (ih + gap) + gap) / 2;
      items.forEach(function (el, i) {
        var cx = (i % cols + .5) * (iw + gap), cy = top + (Math.floor(i / cols) + .5) * (ih + gap);
        if (doc.dir === 'rtl') cx = W - cx;
        var rot = (6 + Math.random() * 22) * (Math.random() < .5 ? -1 : 1);
        el.style.setProperty('--x', ((px - cx) * .72 + (Math.random() - .5) * 150).toFixed(0) + 'px');
        el.style.setProperty('--y', ((py - cy) * .72 + (Math.random() - .5) * 120).toFixed(0) + 'px');
        el.style.setProperty('--r', rot.toFixed(1) + 'deg');
        el.style.setProperty('--ms', (.84 + Math.random() * .22).toFixed(2));
      });
    }
    function delays() {
      items.forEach(function (el, i) {
        var c = i % cols, r = Math.floor(i / cols);
        var t = (c / Math.max(1, cols - 1)) * .78 + (r / Math.max(1, rows - 1)) * .22;
        el.style.setProperty('--d', Math.round(40 + Math.pow(t, .92) * 480 + Math.random() * 70) + 'ms');
      });
    }
    function settle() {
      clearTimeout(timer);
      var mine = ++token;
      delays(); pf.classList.remove('is-messy');
      timer = setTimeout(function () { if (mine === token) { pf.classList.remove('is-run'); pf.classList.add('is-ready'); } }, 1500);
    }
    function shuffle() {
      if (reduce.matches) return;
      clearTimeout(timer); var mine = ++token;
      scatter(); pf.style.setProperty('--k', '.55'); pf.classList.add('is-messy', 'is-run');
      timer = setTimeout(function () { if (mine === token) settle(); }, 430);
    }

    /* pointer light: rAF-throttled, desktop mice only */
    function paint() {
      raf = 0;
      if (!active || !visible) { clear(); return; }
      var r = pf.getBoundingClientRect(), gx = tx - r.left, gy = ty - r.top;
      if (first) { sx = gx; sy = gy; first = false; }
      sx += (gx - sx) * .22; sy += (gy - sy) * .22;
      spot.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0)';
      var R = Math.max(220, iw * 2.2);
      for (var i = 0; i < items.length; i++) {
        var gp = geo[i]; if (!gp) continue;
        var dx = sx - gp.x, dy = sy - gp.y, d = Math.sqrt(dx * dx + dy * dy);
        var lit = d < R ? Math.pow(1 - d / R, 2) * .62 : 0;
        if (Math.abs(gx - gp.x) < iw / 2 && Math.abs(gy - gp.y) < ih / 2) lit = 1;
        apply(items[i], lit);
      }
      if (Math.abs(gx - sx) > .4 || Math.abs(gy - sy) > .4) raf = requestAnimationFrame(paint);
    }
    function apply(el, lit) {
      var q = Math.round(lit * 40);
      if (el._q === q) return; el._q = q;
      if (!q) { el.style.opacity = ''; el.style.scale = ''; return; }
      var z = +el.getAttribute('data-z'), o = z === 0 ? .4 : z === 1 ? .3 : .22, s = z === 0 ? 1 : z === 1 ? .96 : .92;
      el.style.opacity = Math.min(.92, o + lit * .5).toFixed(2);
      el.style.scale = (s + lit * .04).toFixed(3);
    }
    function clear() { pf.classList.remove('has-ptr'); items.forEach(function (el) { el._q = 0; el.style.opacity = ''; el.style.scale = ''; }); first = true; }
    function kick() { if (!raf) raf = requestAnimationFrame(paint); }
    function onMove(e) {
      if (e.pointerType === 'touch' || reduce.matches || !visible) return;
      tx = e.clientX; ty = e.clientY;
      if (!active) { active = true; pf.classList.add('has-ptr'); }
      kick();
    }
    function onLeave() { active = false; if (raf) cancelAnimationFrame(raf); raf = 0; clear(); }
    function setVisible(v) {
      visible = v && !document.hidden;
      pf.classList.toggle('is-paused', !visible);
      if (!visible) onLeave();
    }

    /* build, wait for the thumbnails, then play the wave once */
    layout();
    if (reduce.matches) { pf.classList.add('is-ready', 'is-in'); }
    else {
      pf.classList.add('is-messy', 'is-run');
      var done = false;
      var go = function () { if (done) return; done = true; requestAnimationFrame(function () { pf.classList.add('is-in'); setTimeout(settle, 260); }); };
      Promise.all($$('img', grid).map(function (im) { return im.decode ? im.decode().catch(function () {}) : Promise.resolve(); })).then(go);
      setTimeout(go, 900);
    }
    if (btn) {
      btn.hidden = reduce.matches; btn.addEventListener('click', shuffle);
      if (reduce.addEventListener) reduce.addEventListener('change', function () { btn.hidden = reduce.matches; if (reduce.matches) { pf.classList.remove('is-messy'); onLeave(); } });
    }
    if (fine.matches) {
      hero.addEventListener('pointermove', onMove, { passive: true });
      hero.addEventListener('pointerleave', onLeave);
      window.addEventListener('scroll', function () { if (active) kick(); }, { passive: true });
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { setVisible(en[0].isIntersecting); }, { threshold: 0 }).observe(hero);
    document.addEventListener('visibilitychange', function () { setVisible(!document.hidden); });
    if ('ResizeObserver' in window) {
      var rq = 0;
      new ResizeObserver(function () { if (rq) return; rq = requestAnimationFrame(function () { rq = 0; layout(); }); }).observe(pf);
    } else window.addEventListener('resize', layout);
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

  /* ---------- version badge (GitHub API, cached for the session, silent on failure) ---------- */
  function fetchVersion() {
    var key = 'aflamak-site-ver';
    try { var c = sessionStorage.getItem(key); if (c) { version = c; paintVersion(); return; } } catch (e) {}
    if (!('fetch' in window)) return;
    var ctl = ('AbortController' in window) ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, 6000);
    fetch('https://api.github.com/repos/' + REPO + '/releases/latest', { headers: { Accept: 'application/vnd.github+json' }, signal: ctl ? ctl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(function (j) {
        var v = String((j && j.tag_name) || '').trim(); if (!v) return;
        version = /^v/i.test(v) ? v : 'v' + v;
        try { sessionStorage.setItem(key, version); } catch (e) {}
        paintVersion();
      })
      .catch(function () {})
      .then(function () { clearTimeout(to); });
  }

  /* ---------- init ---------- */
  function start() {
    var want = 'en';
    try { var q = new URLSearchParams(location.search).get('lang'); if (q === 'ar' || q === 'en') want = q; else { var s = localStorage.getItem(STORE); if (s === 'ar' || s === 'en') want = s; } } catch (e) {}
    $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); }); });
    setLang(want, false);
    reveal(); heroField(); how(); tour(); faq(); fetchVersion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
