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
    foot_links: 'روابط', l_gh: 'GitHub', l_rel: 'آخر إصدار', l_issues: 'بلّغ عن مشكلة أو ابعت فكرة', l_me: 'من صنع أحمد رجب',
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

  /* ---------- hero: messy download folders -> sorted library, driven by scroll ---------- */
  /* Film titles here are always the English ones (no Arabic films in this set). */
  var FX_FILMS = [
    ['Interstellar', 2014, 'h01', 'Interstellar.2014.2160p.UHD.BluRay.x265'], ['Coco', 2017, 'h04', 'Coco.2017.1080p.WEBRip.x264-RARBG'],
    ['Spirited Away', 2001, 'h11', 'Spirited.Away.2001.BDRip.AC3'], ['Toy Story', 1995, 'h16', 'Toy.Story.1995.REMASTERED.1080p.WEB-DL'],
    ['Arrival', 2016, 'h21', 'Arrival.2016.2160p.UHD.HDR.x265-GROUP'],
    ['Inception', 2010, 'h02', 'Inception.2010.720p.BRRip.XviD-RARBG'], ['Finding Nemo', 2003, 'h05', 'Finding.Nemo.2003.BDRip.1080p.AC3'],
    ['The Lion King', 1994, 'h15', 'The.Lion.King.1994.720p.BluRay.x264'], ['Your Name', 2016, 'h12', '[SubsPlease] Kimi no Na wa (2016) [BD 1080p]'],
    ['Klaus', 2019, 'h19', 'Klaus.2019.WEBRip.1080p.NF.DDP5.1'],
    ['Dune: Part Two', 2024, 'h03', 'Dune.Part.Two.2024.1080p.WEB-DL.x265-YTS'], ['Inside Out', 2015, 'h10', 'Inside.Out.2015.1080p.BluRay.DTS.x264'],
    ['Back to the Future', 1985, 'h07', 'Back.To.The.Future.1985.REMASTERED.720p'], ['Up', 2009, 'h14', 'Up.2009.1080p.BluRay.x264-YIFY'],
    ['Life of Pi', 2012, 'h20', 'Life.of.Pi.2012.3D.HSBS.1080p'],
    ['WALL-E', 2008, 'h13', 'WALL-E.2008.BluRay.1080p.DTS-HD.MA'], ['Aladdin', 1992, 'h17', 'Aladdin.1992.1080p.BluRay.x265-RARBG'],
    ['Into the Spider-Verse', 2018, 'h06', 'Spider-Man.Into.The.Spider-Verse.2018.WEBRip'], ['Life Is Beautiful', 1997, 'h08', 'La.Vita.E.Bella.1997.BluRay.x264-CiNEFiLE'],
    ['Ratatouille', 2007, 'h18', 'Ratatouille.2007.BDRip.x264.AAC']
  ];
  var fxBtns = [];
  function fxLang() {
    fxBtns.forEach(function (b) {
      var m = b._m;
      b.setAttribute('aria-label', (lang === 'ar' ? 'فولدر ' : 'Folder ') + m.m + (lang === 'ar' ? '، اضغط تشوف ' : ': show ') + m.t + ', ' + m.y);
    });
  }
  function heroFx() {
    var stage = $('#fx-stage'), box = $('#fx'), hero = $('#top'), pin = $('.hero-pin'), spot = $('.fx-spot', stage); if (!stage) return;
    var N = FX_FILMS.length, COLS = 5, ROWS = 4, LAB = 0;
    function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function bez(x1, y1, x2, y2) { return function (x) { if (x <= 0) return 0; if (x >= 1) return 1; var t = x, i, cx, d; for (i = 0; i < 6; i++) { cx = 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t - x; d = 3 * (1 - t) * (1 - t) * x1 + 6 * (1 - t) * t * (x2 - x1) + 3 * t * t * (1 - x2); if (Math.abs(d) < 1e-5) break; t -= cx / d; } t = Math.min(1, Math.max(0, t)); return 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t; }; }
    var easeMove = bez(.21, .76, .25, 1), easeFlip = bez(.45, 0, .2, 1);
    function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function lerp(a, b, t) { return a + (b - a) * t; }
    var r = rng(11), perm = [], layers = [], i;
    for (i = 0; i < N; i++) perm.push(i);
    for (i = N - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t0 = perm[i]; perm[i] = perm[j]; perm[j] = t0; }
    for (i = 0; i < N; i++) layers.push(i < 7 ? 0 : i < 14 ? 1 : 2);
    for (i = N - 1; i > 0; i--) { var k = Math.floor(r() * (i + 1)), t1 = layers[i]; layers[i] = layers[k]; layers[k] = t1; }
    var rtl = document.documentElement.dir === 'rtl';
    var cards = FX_FILMS.map(function (f, n) {
      var L = layers[n], col = n % COLS, row = Math.floor(n / COLS), pc = perm[n] % COLS, pr = Math.floor(perm[n] / COLS);
      var b = document.createElement('button'); b.type = 'button'; b.className = 'fx-btn'; b._m = { t: f[0], y: f[1], m: f[3] };
      b.style.setProperty('--e', Math.round(r() * 520) + 'ms');
      b.innerHTML = '<span class="fx-card"><span class="fx-face fx-f l' + L + '"><svg class="fx-folder" viewBox="0 0 64 52" aria-hidden="true"><use href="#i-wfolder"/></svg></span>' +
        '<span class="fx-face fx-b"><img src="assets/img/hero/' + f[2] + '.webp" width="140" height="210" alt="" draggable="false" decoding="async"></span></span>' +
        '<span class="fx-name" aria-hidden="true"></span><span class="fx-lc" aria-hidden="true"><b lang="en" dir="ltr"></b><small></small></span>';
      $('.fx-name', b).textContent = f[3]; $('.fx-lc b', b).textContent = f[0]; $('.fx-lc small', b).textContent = f[1];
      stage.insertBefore(b, spot);
      var wave = ((row * COLS + (rtl ? COLS - 1 - col : col)) / (N - 1));
      return { b: b, card: $('.fx-card', b), lab: $('.fx-lc', b), nm: $('.fx-name', b), nk: '', L: L, col: col, row: row,
        nx: clamp((pc + (r() - .5) * .34) / (COLS - 1)), ny: clamp((pr + (r() - .5) * .3) / (ROWS - 1)),
        rot: (r() - .5) * 38, s0: .9 + L * .22, start: .4 * Math.pow(wave, .85) + (r() - .5) * .03,
        ph: r() * 6.28, sp: .45 + r() * .4, amp: 1.6 + L * 1.5, hv: 0, ht: 0, px: 0, py: 0, gx: 0, gy: 0, key: '', ckey: '', lk: '', z: -1 };
    });
    fxBtns = cards.map(function (c) { return c.b; }); fxLang();
    var W = 0, H = 0, cw = 0, ch = 0;
    function measure() {
      W = stage.clientWidth; H = stage.clientHeight; cw = Math.round(Math.min(W * .146, 96)); ch = Math.round(cw * 1.5); LAB = W < 420 ? 30 : 36;
      stage.style.setProperty('--cw', cw + 'px'); stage.style.setProperty('--ch', ch + 'px');
      var gx = (W - cw) / (COLS - 1), gy = (H - ch - LAB) / (ROWS - 1);
      cards.forEach(function (c) { c.gx = cw / 2 + c.col * gx; c.gy = ch / 2 + c.row * gy; c.px = lerp(cw * .62, W - cw * .62, c.nx); c.py = lerp(ch * .46, H - LAB - ch * .46, c.ny); c.key = ''; });
    }
    var still = reduce.matches, tp = 0, ps = 0, scrollDirty = true, visible = true, raf = 0, last = 0, mx = -1, my = -1, sx = 0, sy = 0, spotOn = false, fine = matchMedia('(hover: hover) and (pointer: fine)');
    var pinQ = matchMedia('(min-width: 900px) and (min-height: 640px)');
    function readP() {
      var v;
      if (still) return 1;
      if (pinQ.matches && pin) { var rr = hero.getBoundingClientRect(), run = hero.offsetHeight - pin.offsetHeight; v = run > 40 ? (65 - rr.top) / run : 0; }
      else { var sr = stage.getBoundingClientRect(); v = (.8 - (sr.top + sr.height / 2) / innerHeight) / .38; }
      return clamp(v);
    }
    function render(time) {
      var busy = false, k;
      cards.forEach(function (c) {
        var t = clamp((ps - c.start) / .6), e = easeMove(t), h = c.hv, fl = Math.max(easeFlip(clamp((t - .3) / .42)), h), un = Math.max(clamp(t / .55), h);
        var fa = (1 - Math.max(e, h)) * c.amp, x = lerp(c.px, c.gx, e), y = lerp(c.py, c.gy, e);
        if (!still && fa > .01) { x += Math.sin(time * c.sp + c.ph) * fa; y += Math.cos(time * c.sp * .8 + c.ph * 1.7) * fa * 1.2; }
        y -= Math.sin(Math.PI * t) * 9 * (1 - h) + h * ch * .06;
        var rot = c.rot * (1 - easeMove(un)) + (still ? 0 : Math.sin(time * c.sp * .6 + c.ph) * .9 * (1 - e));
        var sc = lerp(c.s0, 1, e); sc = lerp(sc, 1.08, h);
        k = 'translate3d(' + (x - cw / 2).toFixed(1) + 'px,' + (y - ch / 2).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        if (k !== c.key) { c.b.style.transform = k; c.key = k; }
        k = 'perspective(700px) rotateY(' + (180 * fl).toFixed(1) + 'deg)';
        if (k !== c.ckey) { c.card.style.transform = k; c.ckey = k; }
        k = Math.max(h, clamp((t - .78) / .22)).toFixed(2);
        if (k !== c.lk) { c.lab.style.opacity = k; c.lk = k; }
        k = ((1 - clamp(t / .3)) * (1 - Math.min(1, h * 2)) * (c.L === 0 ? .55 : 1)).toFixed(2);
        if (k !== c.nk) { c.nm.style.opacity = k; c.nk = k; }
        var z = h > .02 ? 100 : t > .02 ? 30 + c.L : 1 + c.L * 10;
        if (z !== c.z) { c.b.style.zIndex = z; c.z = z; }
      });
    }
    function frame(now) {
      raf = 0; if (!visible) return;
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (scrollDirty) { tp = readP(); scrollDirty = false; }
      var d = tp - ps; ps = Math.abs(d) < .0004 ? tp : ps + d * (1 - Math.exp(-dt * 9));
      var kk = 1 - Math.exp(-dt * 13), busy = ps !== tp || (!still && ps < .999);
      cards.forEach(function (c) { var dh = c.ht - c.hv; if (Math.abs(dh) > .002) { c.hv += dh * kk; busy = true; } else c.hv = c.ht; });
      if (spot && spotOn) { sx += (mx - sx) * kk * .7; sy += (my - sy) * kk * .7; spot.style.transform = 'translate3d(' + (sx - 170).toFixed(1) + 'px,' + (sy - 170).toFixed(1) + 'px,0)'; busy = busy || Math.abs(mx - sx) + Math.abs(my - sy) > .5; }
      render(now / 1000);
      if (busy) kick();
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
    function dirty() { scrollDirty = true; kick(); }
    function setVisible(v) { visible = v && !document.hidden; if (visible) { last = 0; dirty(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function hover(c, on) { if (on) cards.forEach(function (o) { if (o !== c) o.ht = 0, o.b.classList.remove('is-on'); }); c.ht = on ? 1 : 0; c.b.classList.toggle('is-on', on); kick(); }
    cards.forEach(function (c) {
      var b = c.b;
      b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') hover(c, true); });
      b.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') hover(c, false); });
      b.addEventListener('focus', function () { hover(c, true); });
      b.addEventListener('blur', function () { hover(c, false); });
      b.addEventListener('click', function (e) { if (e.pointerType === 'mouse' || e.detail === 0) return; hover(c, !(c.ht === 1)); }); /* touch: tap toggles */
    });
    document.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && !e.target.closest('.fx-btn')) cards.forEach(function (c) { if (c.ht) hover(c, false); }); }, { passive: true });
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || !fine.matches || still || !spot) return;
      var rc = stage.getBoundingClientRect(); mx = e.clientX - rc.left; my = e.clientY - rc.top;
      if (!spotOn) { spotOn = true; sx = mx; sy = my; spot.classList.add('on'); }
      kick();
    });
    stage.addEventListener('pointerleave', function () { if (spot) { spotOn = false; spot.classList.remove('on'); } });
    addEventListener('scroll', dirty, { passive: true });
    addEventListener('resize', function () { measure(); dirty(); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { measure(); dirty(); }).observe(stage);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { setVisible(en[0].isIntersecting); }, { rootMargin: '60px' }).observe(hero);
    document.addEventListener('visibilitychange', function () { setVisible(true); });
    (reduce.addEventListener ? reduce.addEventListener.bind(reduce, 'change') : reduce.addListener.bind(reduce))(function () { still = reduce.matches; cards.forEach(function (c) { c.ht = c.hv = 0; }); dirty(); });
    measure(); if (still) ps = tp = 1; else { tp = readP(); ps = tp; }
    render(0); kick();
  }

  /* ---------- scroll-driven steps: a tall section pins its content, progress picks the step ---------- */
  function scrollSteps(sec, n, apply) {
    if (!sec) return;
    var pinned = sec.querySelector(':scope > .wrap'), cur = -1, queued = false;
    function upd() {
      queued = false;
      if (reduce.matches || !pinned) return;
      var rc = sec.getBoundingClientRect(), run = rc.height - pinned.offsetHeight;
      if (run < 40) return;
      var i = Math.max(0, Math.min(n - 1, Math.floor(((65 - rc.top) / run) * n)));
      if (i !== cur) { cur = i; apply(i); }
    }
    function q() { if (!queued) { queued = true; requestAnimationFrame(upd); } }
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); q();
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
    function tick() { clearTimeout(timer); if (reduce.matches || held || !visible || scrolly()) return; timer = setTimeout(function () { show(phase + 1, true); tick(); }, phase === 2 ? DUR + 1200 : DUR); }
    function pause(on) { held = on; box.classList.toggle('paused', on || reduce.matches); if (on) clearTimeout(timer); else { show(phase, true); tick(); } }
    steps.forEach(function (s, i) {
      s.addEventListener('click', function () { clearTimeout(timer); held = true; box.classList.add('paused'); show(i); });
    });
    $$('.step', box).concat([demo]).forEach(function (el) {
      el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !box.classList.contains('paused')) { held = true; clearTimeout(timer); box.classList.add('paused'); box.dataset.hover = '1'; } });
    });
    box.addEventListener('pointerleave', function (e) { if (box.dataset.hover) { delete box.dataset.hover; held = false; box.classList.remove('paused'); show(phase, true); tick(); } });
    if (reduce.matches) box.classList.add('paused');
    function scrolly() { return !reduce.matches && box.closest('.scrolly'); }
    if (scrolly()) box.classList.add('paused');
    scrollSteps($('#how'), 3, function (i) { held = true; clearTimeout(timer); box.classList.add('paused'); show(i); });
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
    scrollSteps($('#tour'), tabs.length, function (i) { select(tabs[i].getAttribute('data-tab')); });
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
