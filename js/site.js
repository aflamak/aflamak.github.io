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
  var AR_PAGE = /\/ar\/?$/.test(location.pathname);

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
    f4_t: 'فلاتر لكل حاجة', f4_d: 'فلتر بالقسم والنوع واللغة والسنة والمدة والنجوم. جرّب اتنين منهم هنا:',
    tn_t: 'سهرة الليلة', tn_d: 'مش عارف تتفرج على إيه؟ بيختار لك فيلم من أفلامك.',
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
    upd: 'أفلامك بيحدّث نفسه: بينزّل النسخة الجديدة في الخلفية ويطلب منك تعيد تشغيله. ولو نسختك 1.21 أو أقدم، سطّب النسخة الجديدة فوقها مرة واحدة. ومكتبتك وإعداداتك بتفضل زي ما هي.',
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
    foot_links: 'روابط', l_gh: 'GitHub', l_rel: 'آخر إصدار', l_issues: 'بلّغ عن مشكلة أو ابعت فكرة', l_me: 'عمله أحمد رجب',
    foot_credits: 'المصادر',
    c1: 'تقييمات Letterboxd: بيانات منشورة من Titouan Mokrani (<a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a>)، وتقييمات الأفلام الجديدة من <a href="https://letterboxd.com">Letterboxd</a>.',
    c2: 'معلومات الأفلام من IMDb و Cinemeta، وتفاصيل إضافية والأسامي العربي من <a href="https://www.wikidata.org">Wikidata</a>.',
    c3: 'الترجمة من <a href="https://www.opensubtitles.com">OpenSubtitles</a>.',
    fine: 'بوسترات الأفلام والصور اللي في اللقطات بتاعة أصحابها. أفلامك مشروع مستقل وملوش علاقة بـ Letterboxd أو IMDb أو Wikidata أو OpenSubtitles. خط Jost من Owen Earl، رخصة SIL Open Font.',
    page_title: 'أفلامك: برنامج مجاني لترتيب وتنظيم الأفلام على ويندوز',
    page_desc: 'أفلامك برنامج مجاني لويندوز بيرتّب وينظّم الأفلام اللي على جهازك: بيتعرّف على كل فيلم، ويجيب البوستر والمعلومات وتقييم Letterboxd، ويقسّم الملفات في فولدرات نضيفة، ويساعدك تختار تتفرج على إيه. بالعربي والإنجليزي.',
    ver_prefix: 'آخر إصدار',
    nav_play: 'جرّبه', nav_about: 'عنّي', about_h: 'عنّي', about_lead: 'أنا أحمد، اللي عمل أفلامك. وبعمل كمان محتوى عن الجيمنج والأفلام.', sup_h: 'عجبك أفلامك؟', sup_d: 'البرنامج مجاني. لو حابب تدعمني عشان أكمّل تطويره، تقدر تبعت أي مبلغ على PayPal.', sup_btn: 'ادعمني على PayPal', fol_h: 'تابعني', fol_d: 'بنزّل محتوى جيمنج وأفلام. تابعني لو حابب.', fol_gaming: 'جيمنج', fol_movies: 'أفلام', fol_all: 'كل لينكاتي', duo_label: 'قارن الواجهة العربي بالإنجليزي', rail_top: 'فوق',
    fx_hint: 'امسك فولدر وارميه، أو عدّي عليه تشوف الفيلم',
    play_eye: 'جرّبه بنفسك', play_h: 'شوف بيقرا الأسامي المتلخبطة إزاي', play_lead: 'دوس على أي ملف من التحميلات دي، وشوف أفلامك بيطلّع منه اسم الفيلم وسنته، وبيحطه في أنهي فولدر.',
    play_found: 'عرفه',
    sec_anim: 'أنيميشن',
    w_rate_label: 'أقل تقييم', w_sec_label: 'القسم', w_all: 'الكل', w_filter_none: 'مفيش فيلم طابق الفلتر', w_filter_one: 'فيلم واحد طابق الفلتر', w_filter_two: 'فيلمين طابقوا الفلتر', w_filter_count: '{n} أفلام طابقوا الفلتر', w_filter_many: '{n} فيلم طابقوا الفلتر',
    w_pick: 'اختارلي', w_pick_again: 'اختار تاني', w_pick_hint: 'دوس «اختارلي»',
    w_resume_label: 'وقفت فين', w_resume: 'كمّل من {t}'
  };
  var EN_EXTRA = { page_title: document.title, page_desc: ($('meta[name="description"]') || {}).content || '', ver_prefix: 'Latest version', alt_duo_en: 'The library in the English interface', alt_duo_ar: 'The library in the Arabic interface',
    f9_t: '', f9_d: '',
    play_found: 'Recognized',
    sec_anim: 'Animation',
    rail_top: 'Top', duo_label: 'Compare the English and Arabic interface',
    w_sec_label: 'Section', w_filter_none: 'No films match', w_filter_one: '1 film matches', w_filter_two: '2 films match', w_filter_count: '{n} films match', w_filter_many: '{n} films match',
    w_pick_again: 'Pick again', w_pick_hint: 'Press Pick for me',
    w_resume: 'Resume from {t}' };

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

  function t(k, vars) { var d = lang === 'ar' ? AR : EN, v = (k in d) ? d[k] : (EN[k] || ''); return vars ? v.replace(/\{(\w+)\}/g, function (m, n) { return n in vars ? vars[n] : m; }) : v; }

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
    var feats = $('#feats'); if (feats) feats.setAttribute('data-count', lang === 'ar' ? '7' : '6');
    splitHero();
    fxLang();
    paintVersion();
    setCaption(currentTab, true);
    if (window.__aflamakPaint) window.__aflamakPaint.forEach(function (f) { f(); });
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
    ['Inception', 2010, 'h02', 'Inception.2010.720p.BRRip.XviD-RARBG'], ['The Dark Knight', 2008, 'h25', 'The.Dark.Knight.2008.1080p.BluRay.x264-REFiNED'],
    ['The Godfather', 1972, 'h26', 'The.Godfather.1972.REMASTERED.1080p.BluRay'], ['Your Name', 2016, 'h12', '[SubsPlease] Kimi no Na wa (2016) [BD 1080p]'],
    ['Joker', 2019, 'h28', 'Joker.2019.2160p.UHD.BluRay.x265-TERMiNAL'],
    ['Dune: Part Two', 2024, 'h03', 'Dune.Part.Two.2024.1080p.WEB-DL.x265-YTS'], ['Pulp Fiction', 1994, 'h27', 'Pulp.Fiction.1994.720p.BRRip.x264-YIFY'],
    ['Back to the Future', 1985, 'h07', 'Back.To.The.Future.1985.REMASTERED.720p'], ['The Matrix', 1999, 'h29', 'The.Matrix.1999.1080p.BluRay.DTS.x264'],
    ['Life of Pi', 2012, 'h20', 'Life.of.Pi.2012.3D.HSBS.1080p'],
    ['WALL-E', 2008, 'h13', 'WALL-E.2008.BluRay.1080p.DTS-HD.MA'], ['Whiplash', 2014, 'h30', 'Whiplash.2014.1080p.WEB-DL.AAC'],
    ['Into the Spider-Verse', 2018, 'h06', 'Spider-Man.Into.The.Spider-Verse.2018.WEBRip'], ['Life Is Beautiful', 1997, 'h08', 'La.Vita.E.Bella.1997.BluRay.x264-CiNEFiLE'],
    ['Mad Max: Fury Road', 2015, 'h31', 'Mad.Max.Fury.Road.2015.1080p.BluRay.x265']
  ];
  var fxBtns = [];
  function fxLang() {
    fxBtns.forEach(function (b) {
      var m = b._m;
      b.setAttribute('aria-label', (lang === 'ar' ? 'فولدر ' : 'Folder ') + m.m + (lang === 'ar' ? '، اضغط تشوف ' : ': show ') + m.t + ', ' + m.y);
    });
  }
  /* At the very top, the mouse wheel sorts the folders first and only then moves the page (smoothScroll feeds it).
     Keyboard, scrollbar and touch still scroll normally; the folders then sort as the hero scrolls away. */
  var heroGate = { p: 0, on: false, nudge: function () {} };
  function heroFx() {
    var stage = $('#fx-stage'), box = $('#fx'), hero = $('#top'), pin = $('.hero-pin'), hint = $('.fx-hint'); if (!stage) return;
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
      stage.appendChild(b);
      var wave = ((row * COLS + (rtl ? COLS - 1 - col : col)) / (N - 1));
      return { b: b, card: $('.fx-card', b), lab: $('.fx-lc', b), nm: $('.fx-name', b), nk: '', L: L, col: col, row: row,
        nx: clamp((pc + (r() - .5) * .34) / (COLS - 1)), ny: clamp((pr + (r() - .5) * .3) / (ROWS - 1)),
        rot: (r() - .5) * 38, s0: .9 + L * .22, start: .4 * Math.pow(wave, .85) + (r() - .5) * .03,
        ph: r() * 6.28, sp: .45 + r() * .4, amp: 1.6 + L * 1.5, hv: 0, ht: 0, px: 0, py: 0, gx: 0, gy: 0, key: '', ckey: '', lk: '', z: -1,
        dx: 0, dy: 0, vx: 0, vy: 0, drag: false, lean: 0, lift: 0, tx: 0, ty: 0, rx: 0, ry: 0 };
    });
    fxBtns = cards.map(function (c) { return c.b; }); fxLang();
    var W = 0, H = 0, cw = 0, ch = 0;
    function measure() {
      W = stage.clientWidth; H = stage.clientHeight; cw = Math.round(Math.min(W * .146, 96)); ch = Math.round(cw * 1.5); LAB = W < 420 ? 30 : 36;
      stage.style.setProperty('--cw', cw + 'px'); stage.style.setProperty('--ch', ch + 'px');
      var gx = (W - cw) / (COLS - 1), gy = (H - ch - LAB) / (ROWS - 1);
      cards.forEach(function (c) { c.gx = cw / 2 + c.col * gx; c.gy = ch / 2 + c.row * gy; c.px = lerp(cw * .62, W - cw * .62, c.nx); c.py = lerp(ch * .46, H - LAB - ch * .46, c.ny); c.key = ''; });
    }
    var still = reduce.matches, tp = 0, ps = 0, scrollDirty = true, visible = true, raf = 0, last = 0, fine = matchMedia('(hover: hover) and (pointer: fine)');
    var pinQ = { matches: false }; // the hero used to pin here; now it scrolls so the tour shows below it
    function readP() {
      var v;
      if (still) return 1;
      if (pinQ.matches && pin) { var rr = hero.getBoundingClientRect(), run = hero.offsetHeight - pin.offsetHeight; v = run > 40 ? (65 - rr.top) / run : 0; }
      else {
        /* not pinned (narrow or short windows): always messy at the top of the page, sorted as you scroll past the pile */
        var sr = stage.getBoundingClientRect(), top = sr.top + scrollY, from = Math.max(0, top + sr.height * .5 - innerHeight * .8);
        v = Math.max((scrollY - from) / Math.max(120, sr.height * .75), heroGate.p);
      }
      return clamp(v);
    }
    function render(time) {
      var busy = false, k;
      cards.forEach(function (c) {
        var t = clamp((ps - c.start) / .6), e = easeMove(t), h = c.hv, fl = Math.max(easeFlip(clamp((t - .3) / .42)), h), un = Math.max(clamp(t / .55), h);
        var fa = (1 - Math.max(e, h)) * c.amp, x = lerp(c.px, c.gx, e) + c.dx, y = lerp(c.py, c.gy, e) + c.dy;
        if (!still && fa > .01) { x += Math.sin(time * c.sp + c.ph) * fa; y += Math.cos(time * c.sp * .8 + c.ph * 1.7) * fa * 1.2; }
        y -= Math.sin(Math.PI * t) * 9 * (1 - h) + h * ch * .06;
        var rot = c.rot * (1 - easeMove(un)) + (still ? 0 : Math.sin(time * c.sp * .6 + c.ph) * .9 * (1 - e)) + c.lean;
        var sc = lerp(c.s0, 1, e); sc = lerp(sc, 1.08, h); sc = lerp(sc, 1.14, c.lift);
        k = 'translate3d(' + (x - cw / 2).toFixed(1) + 'px,' + (y - ch / 2).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
        if (k !== c.key) { c.b.style.transform = k; c.key = k; }
        k = 'perspective(700px) rotateX(' + c.rx.toFixed(2) + 'deg) rotateY(' + (180 * fl + c.ry).toFixed(2) + 'deg)';
        if (k !== c.ckey) { c.card.style.transform = k; c.ckey = k; }
        k = Math.max(h, clamp((t - .78) / .22)).toFixed(2);
        if (k !== c.lk) { c.lab.style.opacity = k; c.lk = k; }
        k = ((1 - clamp(t / .3)) * (1 - Math.min(1, h * 2)) * (c.L === 0 ? .55 : 1)).toFixed(2);
        if (k !== c.nk) { c.nm.style.opacity = k; c.nk = k; }
        var z = c.drag || c.lift > .05 ? 120 : h > .02 ? 100 : t > .02 ? 30 + c.L : 1 + c.L * 10;
        if (z !== c.z) { c.b.style.zIndex = z; c.z = z; }
      });
    }
    function frame(now) {
      raf = 0; if (!visible) return;
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (scrollDirty) { tp = readP(); scrollDirty = false; }
      var d = tp - ps; ps = Math.abs(d) < .0004 ? tp : ps + d * (1 - Math.exp(-dt * 9));
      var kk = 1 - Math.exp(-dt * 13), busy = ps !== tp || (!still && ps < .999);
      cards.forEach(function (c) {
        var dh = c.ht - c.hv; if (Math.abs(dh) > .002) { c.hv += dh * kk; busy = true; } else c.hv = c.ht;
        /* a thrown folder springs home, carrying the speed it was thrown with (stiffness for ~0.5 s, a little bounce) */
        if (!c.drag && (Math.abs(c.dx) + Math.abs(c.dy) > .3 || Math.abs(c.vx) + Math.abs(c.vy) > 4)) {
          var steps = Math.max(1, Math.ceil(dt / .008)), h2 = dt / steps, K = 150, D = 17;
          for (var q = 0; q < steps; q++) { c.vx += (-K * c.dx - D * c.vx) * h2; c.vy += (-K * c.dy - D * c.vy) * h2; c.dx += c.vx * h2; c.dy += c.vy * h2; }
          busy = true;
        } else if (!c.drag) { c.dx = c.dy = c.vx = c.vy = 0; }
        var lt = c.drag ? 1 : 0, ln = c.drag ? c.lean : 0;
        if (Math.abs(lt - c.lift) > .003) { c.lift += (lt - c.lift) * kk; busy = true; } else c.lift = lt;
        if (!c.drag) { if (Math.abs(c.lean) > .05) { c.lean += (0 - c.lean) * kk * .6; busy = true; } else c.lean = 0; }
        var tx = c.ht ? c.tx : 0, ty = c.ht ? c.ty : 0;
        if (Math.abs(tx - c.rx) + Math.abs(ty - c.ry) > .02) { c.rx += (tx - c.rx) * kk; c.ry += (ty - c.ry) * kk; busy = true; } else { c.rx = tx; c.ry = ty; }
      });
      render(now / 1000);
      if (busy) kick();
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }
    function dirty() { scrollDirty = true; kick(); }
    heroGate.on = !still; heroGate.nudge = dirty;
    function setVisible(v) { visible = v && !document.hidden; if (visible) { last = 0; dirty(); } else if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    function hover(c, on) { if (on) cards.forEach(function (o) { if (o !== c) o.ht = 0, o.b.classList.remove('is-on'); }); c.ht = on ? 1 : 0; c.b.classList.toggle('is-on', on); kick(); }
    var hinted = false;
    cards.forEach(function (c) {
      var b = c.b, st = null, eatClick = false;
      b.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') hover(c, true); });
      b.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch' && !c.drag) { c.tx = c.ty = 0; hover(c, false); } });
      /* mouse / pen: grab a folder (it follows the pointer from where you grabbed it) and throw it; touch keeps scrolling */
      b.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch' || e.button !== 0 || still) return;
        st = { x: e.clientX, y: e.clientY, dx: c.dx, dy: c.dy, moved: false, hist: [{ x: e.clientX, y: e.clientY, t: e.timeStamp }] };
        try { b.setPointerCapture(e.pointerId); } catch (er) {}
      });
      b.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        if (st) {
          var ddx = e.clientX - st.x, ddy = e.clientY - st.y;
          if (!st.moved && ddx * ddx + ddy * ddy > 36) { st.moved = true; c.drag = true; b.classList.add('grab'); if (!hinted && hint) { hinted = true; hint.classList.add('done'); } }
          if (st.moved) {
            c.dx = st.dx + ddx; c.dy = st.dy + ddy; c.vx = c.vy = 0;
            st.hist.push({ x: e.clientX, y: e.clientY, t: e.timeStamp }); if (st.hist.length > 6) st.hist.shift();
            var a = st.hist[0], z2 = st.hist[st.hist.length - 1], el = Math.max(8, z2.t - a.t);
            c.lean = Math.max(-14, Math.min(14, (z2.x - a.x) / el * 9));
            c.tx = c.ty = 0; kick(); return;
          }
        }
        if (c.ht && fine.matches) { /* tilt the hovered poster toward the pointer, with a soft glint that follows it */
          var rc = b.getBoundingClientRect(), u = (e.clientX - rc.left) / rc.width - .5, v = (e.clientY - rc.top) / rc.height - .5;
          c.tx = -v * 16; c.ty = u * 18 * (rtl ? -1 : 1);
          var face = b.querySelector('.fx-b'); face.style.setProperty('--gx', (50 - u * 70).toFixed(1) + '%'); face.style.setProperty('--gy', (50 - v * 70).toFixed(1) + '%');
          kick();
        }
      });
      function release(e) {
        if (!st) return;
        if (st.moved) {
          var hs = st.hist, a = hs[0], z2 = hs[hs.length - 1], el = (z2.t - a.t) / 1000;
          if (el > 0 && e.timeStamp - z2.t < 90) { c.vx = (z2.x - a.x) / el; c.vy = (z2.y - a.y) / el; }
          var sp = Math.hypot(c.vx, c.vy); if (sp > 4200) { c.vx *= 4200 / sp; c.vy *= 4200 / sp; }
          c.drag = false; eatClick = true; b.classList.remove('grab');
          if (!b.matches(':hover')) hover(c, false);
          kick();
        }
        st = null;
      }
      b.addEventListener('pointerup', release); b.addEventListener('pointercancel', release);
      b.addEventListener('click', function (e) { if (eatClick) { eatClick = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
      b.addEventListener('focus', function () { hover(c, true); });
      b.addEventListener('blur', function () { hover(c, false); });
      b.addEventListener('click', function (e) { if (e.pointerType === 'mouse' || e.detail === 0) return; hover(c, !(c.ht === 1)); }); /* touch: tap toggles */
    });
    document.addEventListener('pointerdown', function (e) { if (e.pointerType === 'touch' && !e.target.closest('.fx-btn')) cards.forEach(function (c) { if (c.ht) hover(c, false); }); }, { passive: true });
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
  var capBox = null, capName = '', capTimer = 0;
  function setCaption(name, instant) {
    capBox = capBox || $('#caption'); if (!capBox) return;
    // scrolling through the tour asks for the same caption many times: swapping each time made the text blink
    if (!instant && name === capName) return;
    capName = name; clearTimeout(capTimer);
    var apply = function () { $('#cap-t').innerHTML = t('cap_' + name + '_t'); $('#cap-d').innerHTML = t('cap_' + name + '_d'); $('#cap-t').setAttribute('data-k', 'cap_' + name + '_t'); $('#cap-d').setAttribute('data-k', 'cap_' + name + '_d'); };
    if (instant || reduce.matches) { apply(); capBox.classList.remove('swap'); return; }
    capBox.classList.add('swap');
    capTimer = setTimeout(function () { apply(); capBox.classList.remove('swap'); }, 200);
  }
  function tour() {
    var tabs = $$('.tab'), panel = $('#tourpanel'); if (!tabs.length) return;
    function select(name, focus) {
      currentTab = name;
      tabs.forEach(function (b) {
        var on = b.getAttribute('data-tab') === name;
        b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
        if (on) {
          panel.setAttribute('aria-labelledby', b.id); if (focus) b.focus({ preventScroll: true });
          /* center the tab inside its own row only: scrollIntoView also scrolled the whole page (the site opened halfway down) */
          var row = b.parentNode, left = b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2;
          if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: left, behavior: reduce.matches ? 'auto' : 'smooth' });
        }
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

  /* ---------- shared film data for the playable parts (posters in assets/img/hero) ---------- */
  /* Ratings are rounded Letterboxd averages, for the demo only. Section: w = English & World, a = Anime, n = Animation. */
  var FILMS = [
    ['Interstellar', 2014, 'h01', 4.4, 'w', 169], ['Inception', 2010, 'h02', 4.2, 'w', 148], ['Dune: Part Two', 2024, 'h03', 4.4, 'w', 166],
    ['Coco', 2017, 'h04', 4.2, 'n', 105], ['Finding Nemo', 2003, 'h05', 3.9, 'n', 100], ['Into the Spider-Verse', 2018, 'h06', 4.5, 'n', 117, 'spider-man into the spider-verse'],
    ['Back to the Future', 1985, 'h07', 4.2, 'w', 116], ['Life Is Beautiful', 1997, 'h08', 4.3, 'w', 116, 'la vita e bella'],
    ['Inside Out', 2015, 'h10', 4.0, 'n', 95], ['Spirited Away', 2001, 'h11', 4.5, 'a', 125, 'sen to chihiro no kamikakushi'],
    ['Your Name', 2016, 'h12', 4.3, 'a', 106, 'kimi no na wa'], ['WALL-E', 2008, 'h13', 4.2, 'n', 98, 'wall e'], ['Up', 2009, 'h14', 4.1, 'n', 96],
    ['The Lion King', 1994, 'h15', 4.0, 'n', 88], ['Toy Story', 1995, 'h16', 4.1, 'n', 81], ['Aladdin', 1992, 'h17', 3.8, 'n', 90],
    ['Ratatouille', 2007, 'h18', 4.0, 'n', 111], ['Klaus', 2019, 'h19', 4.1, 'n', 96], ['Life of Pi', 2012, 'h20', 3.7, 'w', 127], ['Arrival', 2016, 'h21', 4.1, 'w', 116]
  ];
  var SECTION_KEY = { w: 'sec_world', a: 'sec_anime', n: 'sec_anim' };
  function poster(code) { return 'assets/img/hero/' + code + '.webp'; }
  function paintLater(f) { (window.__aflamakPaint = window.__aflamakPaint || []).push(f); }
  function esc(v) { return String(v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- try it: read a messy download name the way the app does (title, year, junk) ---------- */
  var JUNK = /^(\d{3,4}p|[48]k|uhd|hdr(10)?\+?|dv|dovi|blu-?ray|brrip|bdrip|bd|bdremux|remux|web-?dl|webrip|web|hdtv|hdrip|dvdrip|dvd|x26[45]|h\.?26[45]|hevc|avc|xvid|divx|aac(\d(\.\d)?)?|ac3|eac3|dts(-hd)?|ma|ddp?(\d(\.\d)?)?|5\.1|7\.1|atmos|truehd|flac|remastered|extended|unrated|uncut|proper|repack|imax|3d|hsbs|10bit|8bit|nf|amzn|dsnp|hmax|yify|yts(\.mx|\.lt)?|rarbg|psa|korean|japanese|french|italian|hindi|subbed|dubbed|multi|dual|internal|limited|criterion|director'?s|cut|edition)$/i;
  function isJunk(tok) { var base = tok.split('-')[0]; return JUNK.test(tok) || JUNK.test(base) || /^\[.*\]$/.test(tok); }
  function norm(v) { return String(v).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function titleCase(v) { return /[A-Z]/.test(v) ? v : v.replace(/\b([a-z])/g, function (m) { return m.toUpperCase(); }); }
  function readName(raw) {
    var name = String(raw || '').split(/[\\/]/).pop().trim(), ext = 'mkv', junk = [], m;
    if ((m = /\.(mkv|mp4|avi|mov|wmv|m4v|ts|webm)$/i.exec(name))) { ext = m[1].toLowerCase(); name = name.slice(0, -m[0].length); }
    name = name.replace(/\[[^\]]*\]|\{[^}]*\}/g, function (b) { junk.push(b); return ' '; });
    var toks = name.replace(/[._]+/g, ' ').replace(/[()]/g, ' ').split(/\s+/).filter(Boolean), yi = -1;
    for (var i = toks.length - 1; i > 0; i--) if (/^(19[2-9]\d|20[0-3]\d)$/.test(toks[i])) { yi = i; break; }
    var cut = yi > -1 ? yi : toks.length;
    if (yi < 0) for (i = 1; i < toks.length; i++) if (isJunk(toks[i])) { cut = i; break; }
    var title = toks.slice(0, cut).join(' ').replace(/\s+-\s*$/, '').trim();
    toks.slice(yi > -1 ? yi + 1 : cut).forEach(function (tk) { junk.push(tk); });
    return { title: titleCase(title), year: yi > -1 ? +toks[yi] : 0, ext: ext, junk: junk };
  }
  function findFilm(r) {
    var n = norm(r.title); if (!n) return null;
    for (var i = 0; i < FILMS.length; i++) {
      var f = FILMS[i];
      if ((norm(f[0]) === n || (f[6] && norm(f[6]) === n)) && (!r.year || Math.abs(r.year - f[1]) <= 1)) return f;
    }
    return null;
  }
  /* Ready-made downloads only (all of them are in FILMS, so every one is recognized).
     It plays through them on its own while in view; a click takes over. */
  var PLAY_FILES = ['Interstellar.2014.2160p.UHD.BluRay.x265-GROUP.mkv', '[SubsPlease] Kimi no Na wa (2016) [BD 1080p].mkv',
    'Spider-Man.Into.The.Spider-Verse.2018.1080p.WEBRip.x264.mp4', 'La.Vita.E.Bella.1997.ITALIAN.BluRay.x264-CiNEFiLE.mkv',
    'Sen.to.Chihiro.no.Kamikakushi.2001.BDRip.mkv', 'the.lion.king.1994.720p.bluray.x264.mkv'];
  var PLAY_DWELL = 4600;
  function ease(el, frames, opts) { return el.animate ? el.animate(frames, Object.assign({ easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }, opts)) : null; }
  function rawHtml(name, r) {
    var parts = name.split(/([\s._()\[\]]+)/), words = {}, yearAt = -1, lastWord = -1;
    r.title.toLowerCase().split(/\s+/).forEach(function (w) { words[w] = 1; });
    parts.forEach(function (p, i) { if (p && !/^[\s._()\[\]]+$/.test(p)) { lastWord = i; if (r.year && p === String(r.year)) yearAt = i; } });
    return parts.map(function (p, i) {
      if (!p) return '';
      var sep = /^[\s._()\[\]]+$/.test(p), cls = 'j';
      if (!sep && i === yearAt) cls = 'y';
      else if (!sep && i === lastWord && p.toLowerCase() === r.ext) cls = 'e';
      else if (!sep && (yearAt < 0 || i < yearAt) && words[p.toLowerCase()]) cls = 'k';
      return '<span class="' + cls + '">' + esc(p) + '</span>';
    }).join('');
  }
  function play() {
    var list = $('#play-list'); if (!list) return;
    var out = $('#play-out'), img = $('#play-img'), raw = $('#play-raw'), wrap = $('.play');
    var cur = 0, seen = false, auto = !reduce.matches, inView = false, hover = false, prog = null, btns = [];
    var folder = '<svg class="i" aria-hidden="true"><use href="#i-folder"/></svg>', sep = '<span class="sep" aria-hidden="true">›</span>';
    PLAY_FILES.forEach(function (name, i) {
      var li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.className = 'play-file'; b.title = name; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-film"/></svg><span dir="ltr">' + esc(name) + '</span><i class="play-prog" aria-hidden="true"></i>';
      b.addEventListener('click', function () { auto = false; if (prog) prog.cancel(); show(i, true); });
      li.appendChild(b); list.appendChild(li); btns.push(b);
    });
    function timer() {
      if (prog) prog.cancel(); prog = null;
      if (!auto || !btns[cur].animate) return;
      prog = btns[cur].querySelector('.play-prog').animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: PLAY_DWELL, easing: 'linear' });
      prog.onfinish = function () { if (auto) show((cur + 1) % PLAY_FILES.length, true); };
      if (!inView || hover || document.hidden) prog.pause();
    }
    function show(i, animate) {
      cur = i;
      btns.forEach(function (b, k) { b.setAttribute('aria-pressed', String(k === i)); });
      var name = PLAY_FILES[i], r = readName(name), f = findFilm(r) || [r.title, r.year, '', 0, 'w'];
      var full = f[0] + ' (' + f[1] + ')', section = t(SECTION_KEY[f[4]]).replace(/&amp;/g, '&'), status = $('#play-status');
      raw.innerHTML = rawHtml(name, r);
      status.className = 'play-status'; status.textContent = t('play_found');
      var title = $('#play-title');
      title.innerHTML = esc(f[0]).split('').map(function (c) { return '<span class="ch">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('') + ' <small>' + f[1] + '</small>';
      $('#play-junk').innerHTML = r.junk.slice(0, 12).map(function (j) { return '<span>' + esc(j) + '</span>'; }).join('');
      $('#play-path').innerHTML = '<span class="seg">' + folder + esc(section) + '</span>' + sep + '<span class="seg"><bdi>' + esc(full) + '</bdi></span>' + sep + '<span class="seg"><bdi>' + esc(full + '.' + r.ext) + '</bdi></span>';
      if (img.getAnimations) img.getAnimations().forEach(function (a) { a.cancel(); });
      img.hidden = !f[2]; if (f[2]) img.src = poster(f[2]);
      timer();
      if (!animate || reduce.matches) { raw.classList.add('read'); return; }
      /* 1. the raw name: junk dims and drops, the title words and year light up */
      raw.classList.remove('read'); void raw.offsetWidth;
      $$('.j', raw).forEach(function (el, k) { ease(el, [{ opacity: 1, transform: 'none' }, { opacity: .22, transform: 'translateY(4px)' }], { duration: 380, delay: 180 + k * 14, fill: 'forwards' }); });
      setTimeout(function () { raw.classList.add('read'); }, 160);
      /* 2. the clean title assembles letter by letter */
      $$('.ch', title).forEach(function (el, k) { ease(el, [{ opacity: 0, transform: 'translateY(.45em) rotate(6deg)', filter: 'blur(5px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 520, delay: 420 + k * 22 }); });
      ease($('small', title), [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 520 + f[0].length * 22 });
      ease(status, [{ opacity: 0, transform: 'scale(.7)' }, { opacity: 1, transform: 'scale(1.06)', offset: .6 }, { opacity: 1, transform: 'none' }], { duration: 480, delay: 380 });
      /* 3. the poster swings in like a card being turned over */
      var turn = doc.dir === 'rtl' ? -1 : 1;
      if (f[2]) ease(img, [{ opacity: 0, transform: 'perspective(700px) rotateY(' + (-75 * turn) + 'deg) scale(.92)' }, { opacity: 1, transform: 'perspective(700px) rotateY(' + (9 * turn) + 'deg) scale(1.02)', offset: .65 }, { opacity: 1, transform: 'none' }], { duration: 760, delay: 480 });
      /* 4. what was dropped falls into a pile, then the path builds left to right */
      $$('span', $('#play-junk')).forEach(function (el, k) { ease(el, [{ opacity: 0, transform: 'translateY(-16px) rotate(' + (k % 2 ? 5 : -5) + 'deg)' }, { opacity: 1, transform: 'none' }], { duration: 460, delay: 640 + k * 40 }); });
      $$('#play-path > *').forEach(function (el, k) { ease(el, [{ opacity: 0, transform: 'translateX(' + (-12 * turn) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 900 + k * 90 }); });
      ease(out, [{ boxShadow: '0 0 0 1px color-mix(in srgb, var(--warm) 40%, transparent), 0 40px 80px -40px #000' }, { boxShadow: '0 0 0 0 transparent, 0 40px 80px -40px #000' }], { duration: 900, delay: 300 });
    }
    function sync() { if (!prog) return; if (inView && !hover && !document.hidden) prog.play(); else prog.pause(); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
      var was = inView; inView = es[0].isIntersecting;
      if (inView && !was && !seen) { seen = true; show(cur, !reduce.matches); } else sync();
    }, { threshold: .45 }).observe(out);
    wrap.addEventListener('pointerenter', function () { hover = true; sync(); });
    wrap.addEventListener('pointerleave', function () { hover = false; sync(); });
    document.addEventListener('visibilitychange', sync);
    paintLater(function () { show(cur, false); });
    show(0, false);
  }

  /* ---------- playable feature cards ---------- */
  function widgets() {
    /* 1. filters: a section chip and a star slider; posters that don't match fade out */
    var rin = $('#w-rate-in'), strip = $('#w-rate-strip'), chips = $$('#w-filter [data-sec]');
    if (rin && strip) {
      var shown = FILMS.slice(0, 12), sec = 'all';
      shown.forEach(function (f) { var im = document.createElement('img'); im.src = poster(f[2]); im.alt = ''; im.loading = 'lazy'; im.title = f[0] + ' · ' + f[3].toFixed(1) + '★'; im._r = f[3]; im._s = f[4]; strip.appendChild(im); });
      var paintRate = function () {
        var v = +rin.value, n = 0;
        $$('img', strip).forEach(function (im) { var on = im._r >= v - 1e-6 && (sec === 'all' || im._s === sec); im.classList.toggle('out', !on); if (on) n++; });
        $('#w-rate-out').textContent = v.toFixed(1) + '★';
        $('#w-rate-count').textContent = t(n === 0 ? 'w_filter_none' : n === 1 ? 'w_filter_one' : n === 2 ? 'w_filter_two' : n <= 10 ? 'w_filter_count' : 'w_filter_many', { n: n });
      };
      rin.addEventListener('input', paintRate);
      chips.forEach(function (c) { c.addEventListener('click', function () { sec = c.getAttribute('data-sec'); chips.forEach(function (o) { o.setAttribute('aria-pressed', String(o === c)); }); paintRate(); }); });
      paintLater(paintRate); paintRate();
    }
    /* 2. tonight's pick: shuffle through posters, then settle on one */
    var stageP = $('#w-pick-stage'), btn = $('#w-pick-btn');
    if (stageP && btn) {
      var stack = [0, 1, 2].map(function (i) { var im = document.createElement('img'); im.alt = ''; im.src = poster(FILMS[(i * 7) % FILMS.length][2]); stageP.appendChild(im); return im; });
      var lay = function () { stack.forEach(function (im, i) { var o = i - 1; im.style.transform = 'translateX(' + (o * 46) + 'px) rotate(' + (o * 9) + 'deg) scale(' + (i === 1 ? 1 : .86) + ')'; im.style.zIndex = i === 1 ? 3 : 1; im.style.opacity = i === 1 ? 1 : .55; }); };
      lay();
      var pick = null, running = false;
      var name = function () { $('#w-pick-name').textContent = pick ? pick[0] + ' · ' + pick[1] : t('w_pick_hint'); $('span', btn).textContent = pick ? t('w_pick_again') : t('w_pick'); };
      btn.addEventListener('click', function () {
        if (running) return; running = true;
        var spins = reduce.matches ? 1 : 11, i = 0, idx = Math.floor(Math.random() * FILMS.length);
        (function step() {
          idx = (idx + 1 + Math.floor(Math.random() * 3)) % FILMS.length;
          stack[0].src = poster(FILMS[(idx + 5) % FILMS.length][2]); stack[1].src = poster(FILMS[idx][2]); stack[2].src = poster(FILMS[(idx + 11) % FILMS.length][2]);
          if (++i < spins) { setTimeout(step, 40 + i * i * 2.4); return; }
          pick = FILMS[idx]; name(); running = false;
          if (stack[1].animate && !reduce.matches) stack[1].animate([{ transform: 'scale(.82) rotate(-4deg)' }, { transform: 'scale(1.08) rotate(1deg)', offset: .6 }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.21,.76,.25,1)' });
        })();
      });
      paintLater(name); name();
    }
    /* 3. continue watching: drag the bar */
    var bar = $('#w-bar');
    if (bar) {
      var total = 169, at = 72, wrapW = $('#w-resume');
      var clock = function (m) { var h = Math.floor(m / 60), mm = Math.round(m % 60); return h + ':' + (mm < 10 ? '0' : '') + mm + ':00'; };
      var setAt = function (m) { at = Math.max(0, Math.min(total, m)); wrapW.style.setProperty('--v', (at / total * 100).toFixed(2) + '%'); bar.setAttribute('aria-valuenow', String(Math.round(at))); bar.setAttribute('aria-valuetext', clock(at)); $('#w-resume-t').textContent = t('w_resume', { t: clock(at) }); };
      var fromX = function (x) { var rc = bar.getBoundingClientRect(), f = (x - rc.left) / rc.width; if (doc.dir === 'rtl') f = 1 - f; setAt(f * total); };
      bar.addEventListener('pointerdown', function (e) { bar.setPointerCapture(e.pointerId); bar.classList.add('drag'); fromX(e.clientX); });
      bar.addEventListener('pointermove', function (e) { if (bar.classList.contains('drag')) fromX(e.clientX); });
      ['pointerup', 'pointercancel'].forEach(function (ev) { bar.addEventListener(ev, function () { bar.classList.remove('drag'); }); });
      bar.addEventListener('keydown', function (e) {
        var fwd = doc.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight', back = doc.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
        if (e.key === fwd || e.key === 'ArrowUp') setAt(at + 5); else if (e.key === back || e.key === 'ArrowDown') setAt(at - 5); else if (e.key === 'Home') setAt(0); else if (e.key === 'End') setAt(total); else return;
        e.preventDefault();
      });
      paintLater(function () { setAt(at); }); setAt(at);
    }
  }

  /* ---------- small touches: card tilt, magnetic download button, reading progress ---------- */
  function touches() {
    var fineQ = matchMedia('(hover: hover) and (pointer: fine)');
    if (!reduce.matches) {
      $$('.card').forEach(function (c) {
        c.addEventListener('pointermove', function (e) {
          if (!fineQ.matches || e.target.closest('input, button, .w-bar')) return;
          var rc = c.getBoundingClientRect(), u = (e.clientX - rc.left) / rc.width - .5, v = (e.clientY - rc.top) / rc.height - .5, k = c.classList.contains('card-play') ? 3 : 6;
          c.classList.add('tilting'); c.style.setProperty('--rx', (-v * k).toFixed(2) + 'deg'); c.style.setProperty('--ry', (u * k).toFixed(2) + 'deg'); c.style.setProperty('--sheen', (100 - (u + .5) * 100).toFixed(0) + '%');
        });
        c.addEventListener('pointerleave', function () { c.classList.remove('tilting'); c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); });
      });
      $$('.btn-primary.btn-lg').forEach(function (b) {
        b.classList.add('mag');
        b.addEventListener('pointermove', function (e) { if (!fineQ.matches) return; var rc = b.getBoundingClientRect(); b.classList.add('near'); b.style.transform = 'translate(' + ((e.clientX - rc.left - rc.width / 2) * .18).toFixed(1) + 'px,' + ((e.clientY - rc.top - rc.height / 2) * .28).toFixed(1) + 'px)'; });
        b.addEventListener('pointerleave', function () { b.classList.remove('near'); b.style.transform = ''; });
      });
    }
    var bar = $('.progress'), q = false;
    function prog() { q = false; var max = document.documentElement.scrollHeight - innerHeight; if (bar) bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : '0'); }
    addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(prog); } }, { passive: true }); prog();
  }

  /* ---------- languages: drag the line between English and Arabic; it sweeps once to show it can ---------- */
  function duo() {
    var frame = $('.duo-frame'), handle = $('#duo-handle'); if (!frame) return;
    var x = 50, v = 0, goal = 50, raf = 0, last = 0, drag = false;
    function set(p) { x = Math.max(0, Math.min(100, p)); frame.style.setProperty('--x', x.toFixed(2) + '%'); handle.setAttribute('aria-valuenow', String(Math.round(x))); frame.dataset.side = x < 35 ? 'ar' : x > 65 ? 'en' : ''; }
    // spring toward goal (slightly bouncy: it is thrown, so a small overshoot reads as physical)
    function spring(now) {
      var dt = Math.min(.04, (now - (last || now)) / 1000); last = now;
      var w = 11, z = .78; v += (w * w * (goal - x) - 2 * z * w * v) * dt; set(x + v * dt);
      if (Math.abs(goal - x) < .05 && Math.abs(v) < .05) { set(goal); raf = 0; return; }
      raf = requestAnimationFrame(spring);
    }
    function to(p) { goal = Math.max(0, Math.min(100, p)); if (reduce.matches) { set(goal); return; } if (!raf) { last = 0; raf = requestAnimationFrame(spring); } }
    function fromX(cx) { var rc = frame.getBoundingClientRect(); return (cx - rc.left) / rc.width * 100; }
    var hist = [];
    frame.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      drag = true; frame.classList.add('drag'); frame.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); raf = 0; v = 0; hist = [];
      if (e.target.closest('.duo-handle')) return;
      to(fromX(e.clientX));
    });
    frame.addEventListener('pointermove', function (e) {
      if (!drag) return; var p = fromX(e.clientX);
      hist.push([performance.now(), p]); if (hist.length > 5) hist.shift();
      cancelAnimationFrame(raf); raf = 0; set(p); goal = p;
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { frame.addEventListener(ev, function () {
      if (!drag) return; drag = false; frame.classList.remove('drag');
      if (hist.length > 1) { var a = hist[0], b = hist[hist.length - 1], dt = (b[0] - a[0]) / 1000; v = dt > 0 ? (b[1] - a[1]) / dt : 0; }
      // throw: land where the flick was heading
      to(x + v * .12);
    }); });
    handle.addEventListener('keydown', function (e) {
      var k = e.key; if (k === 'ArrowLeft' || k === 'ArrowDown') to(goal - 8); else if (k === 'ArrowRight' || k === 'ArrowUp') to(goal + 8); else if (k === 'Home') to(0); else if (k === 'End') to(100); else return;
      e.preventDefault();
    });
    set(50);
    if (!reduce.matches && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; io.disconnect();
        setTimeout(function () { if (!drag) to(28); }, 350);
        setTimeout(function () { if (!drag) to(70); }, 1150);
        setTimeout(function () { if (!drag) to(50); }, 1950);
      }, { threshold: .55 });
      io.observe(frame);
    }
  }

  /* ---------- section headings: words rise out of a soft blur, one after another ---------- */
  function headings() {
    if (reduce.matches || !('IntersectionObserver' in window)) return;
    var hs = $$('.sec .head h2'), done = new WeakSet();
    function split(h) {
      var text = h.textContent.trim(); if (!text || h.dataset.split === text) return;
      h.innerHTML = text.split(/\s+/).map(function (w) { return '<span class="wd">' + esc(w) + '</span>'; }).join(' ');
      h.dataset.split = h.textContent.trim();
    }
    hs.forEach(split);
    paintLater(function () { hs.forEach(function (h) { h.dataset.split = ''; split(h); }); });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || done.has(e.target)) return; done.add(e.target); io.unobserve(e.target);
        $$('.wd', e.target).forEach(function (w, i) {
          w.animate([{ opacity: 0, transform: 'translateY(.55em) rotate(' + (doc.dir === 'rtl' ? -3 : 3) + 'deg)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
            { duration: 760, delay: 90 + i * 70, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        });
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    hs.forEach(function (h) { io.observe(h); });
  }

  /* ---------- first screen: the tour is centred in its pinned view, which leaves empty room above its tabs.
     Pull the hero up over that room so the tabs and the top of the screenshot show under the download buttons. ---------- */
  function tourPeek() {
    var hero = $('#top'), tabs = $('#tabs'); if (!hero || !tabs) return;
    function fit() {
      var wrap = tabs.parentElement;
      if (getComputedStyle(wrap).position !== 'sticky') { hero.style.marginBottom = ''; return; }
      var gap = tabs.getBoundingClientRect().top - wrap.getBoundingClientRect().top - 14;
      hero.style.marginBottom = gap > 0 ? -Math.round(gap) + 'px' : '';
    }
    addEventListener('resize', fit); addEventListener('load', fit); paintLater(fit); fit();
  }

  /* ---------- feel: smooth wheel scrolling, a scroll rail with the section name, a soft cursor ----------
     All three are for a mouse (fine pointer) only; touch keeps the phone's own scrolling.
     Smooth scrolling and the cursor are off with reduced motion. */
  var fine = matchMedia('(hover: hover) and (pointer: fine)');
  var glideTo = function (y) { scrollTo(0, y); };
  function maxScroll() { return document.documentElement.scrollHeight - innerHeight; }
  function smoothScroll() {
    if (reduce.matches || !fine.matches) return;
    doc.classList.add('glide');
    var target = scrollY, current = scrollY, mode = '', raf = 0, last = 0, from = 0, to = 0, t0 = 0, dur = 0;
    function stop() { cancelAnimationFrame(raf); mode = ''; }
    function tick(now) {
      var dt = Math.min(64, now - last); last = now;
      if (mode === 'wheel') {
        current += (target - current) * (1 - Math.exp(-dt / 110));
        if (Math.abs(target - current) < .4) { current = target; mode = ''; }
      } else if (mode === 'glide') {
        var k = Math.min(1, (now - t0) / dur), e = k < .5 ? 16 * k * k * k * k * k : 1 - Math.pow(-2 * k + 2, 5) / 2;
        current = from + (to - from) * e; if (k >= 1) mode = '';
      }
      scrollTo(0, current);
      if (mode) raf = requestAnimationFrame(tick);
    }
    function run(m) { var was = mode; mode = m; if (!was) { last = performance.now(); raf = requestAnimationFrame(tick); } }
    function inner(el, dy) {
      for (; el && el !== document.body && el !== doc; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) {
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) return true;
        }
      }
      return false;
    }
    addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || inner(e.target, e.deltaY)) return;
      e.preventDefault();
      var dy = e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? innerHeight : 1);
      // at the top: the wheel sorts the folders first (and un-sorts them going back up)
      if (heroGate.on && scrollY < 1 && mode !== 'glide' && (dy > 0 ? heroGate.p < 1 : heroGate.p > 0)) {
        heroGate.p = Math.max(0, Math.min(1, heroGate.p + dy / 750)); heroGate.nudge(); return;
      }
      if (mode !== 'wheel') target = current = scrollY;
      target = Math.max(0, Math.min(maxScroll(), target + dy));
      run('wheel');
    }, { passive: false });
    // keys, dragging the scrollbar or the page's own jumps take over at once
    ['keydown', 'pointerdown'].forEach(function (ev) { addEventListener(ev, function (e) { if (ev === 'pointerdown' && e.target.closest && e.target.closest('.rail')) return; stop(); }, true); });
    glideTo = function (y) {
      y = Math.max(0, Math.min(maxScroll(), y));
      from = current = scrollY; to = target = y; t0 = performance.now();
      dur = Math.min(1500, Math.max(550, 380 + Math.abs(to - from) * .09));
      run('glide');
    };
  }

  function inPageLinks() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
      var id = a.getAttribute('href').slice(1), el = id ? document.getElementById(id) : null;
      if (id && !el) return;
      e.preventDefault();
      // the skip link (and the Arabic page, whose <base> points at the site root) need this handled here
      if (a.classList.contains('skip') && el) { el.setAttribute('tabindex', '-1'); el.focus(); return; }
      var y = el && id !== 'top' ? el.getBoundingClientRect().top + scrollY - 76 : 0;
      if (doc.classList.contains('glide')) glideTo(y); else scrollTo({ top: y, behavior: reduce.matches ? 'auto' : 'smooth' });
      if (location.hash && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    });
  }

  function rail() {
    if (!fine.matches) return;
    var r = document.createElement('div'), th = document.createElement('div'), tag = document.createElement('span'), tagNum = document.createElement('b'), tagName = document.createElement('span');
    r.className = 'rail'; r.setAttribute('aria-hidden', 'true'); th.className = 'rail-thumb'; tag.className = 'rail-tag';
    tag.appendChild(tagNum); tag.appendChild(tagName); th.appendChild(tag); r.appendChild(th); document.body.appendChild(r); doc.classList.add('has-rail');
    var marks = $$('.nav-links a[href^="#"]').map(function (a) { return { el: document.getElementById(a.getAttribute('href').slice(1)), a: a }; }).filter(function (m) { return m.el; });
    var hideT = 0, drag = null, q = false;
    function paint() {
      q = false;
      var max = maxScroll(), h = r.clientHeight, size = Math.max(44, h * innerHeight / document.documentElement.scrollHeight);
      var y = max > 0 ? (h - size) * scrollY / max : 0;
      th.style.height = size + 'px'; th.style.transform = 'translateY(' + y.toFixed(1) + 'px)';
      var name = t('rail_top'), num = 0, line = innerHeight * .4;
      marks.forEach(function (m, i) { if (m.el.getBoundingClientRect().top <= line) { name = m.a.textContent; num = i + 1; } });
      if (tagName.textContent !== name) {
        var down = num > (+tag.dataset.n || 0); tag.dataset.n = num;
        tagNum.textContent = num ? (num < 10 ? '0' : '') + num : '';
        tagName.textContent = name;
        if (tag.animate && !reduce.matches && r.classList.contains('on')) tag.animate([{ opacity: 0, transform: 'translateY(' + (down ? 10 : -10) + 'px)', filter: 'blur(4px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      r.hidden = max <= 0;
    }
    function wake() { r.classList.add('on'); clearTimeout(hideT); hideT = setTimeout(function () { if (!drag) r.classList.remove('on'); }, 900); }
    addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(paint); } wake(); }, { passive: true });
    addEventListener('resize', paint); paintLater(paint); paint();
    th.addEventListener('pointerdown', function (e) {
      e.preventDefault(); th.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, s: scrollY }; r.classList.add('drag', 'on');
    });
    th.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var h = r.clientHeight - th.offsetHeight; if (h <= 0) return;
      scrollTo(0, drag.s + (e.clientY - drag.y) * maxScroll() / h);
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { th.addEventListener(ev, function () { drag = null; r.classList.remove('drag'); wake(); }); });
    r.addEventListener('pointerdown', function (e) {
      if (e.target !== r) return;
      var rc = r.getBoundingClientRect();
      glideTo((e.clientY - rc.top) / rc.height * document.documentElement.scrollHeight - innerHeight / 2);
    });
  }

  /* The cursor is the logo: a small filled play triangle on the pointer, and a thin outline triangle that follows on a
     spring, turns to point where the mouse is heading and stretches a little with speed. Sizes and turns are all in the one
     transform (separate CSS `scale` would scale the position too and throw the triangle to the corner). */
  function cursor() {
    if (reduce.matches || !fine.matches) return;
    var NS = 'http://www.w3.org/2000/svg', grad = '<defs><linearGradient id="cg-{i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2d2d"/><stop offset=".35" stop-color="#ff8a00"/><stop offset=".52" stop-color="#ffd000"/><stop offset=".66" stop-color="#fff1d2"/><stop offset=".8" stop-color="#00c2ff"/><stop offset="1" stop-color="#1e6bff"/></linearGradient></defs>';
    // the logo's play shape: rounded corners and sides that bow out a little
    function roundTri(P, r, bow) {
      var d = '', n = P.length, i;
      function at(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
      for (i = 0; i < n; i++) {
        var a = P[i], b = P[(i + 1) % n], c = P[(i + 2) % n];
        var lab = Math.hypot(b[0] - a[0], b[1] - a[1]), lbc = Math.hypot(c[0] - b[0], c[1] - b[1]);
        var p1 = at(a, b, r / lab), p2 = at(a, b, 1 - r / lab), p3 = at(b, c, r / lbc);
        var mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2, nx = (b[1] - a[1]) / lab, ny = -(b[0] - a[0]) / lab;
        if (!i) d += 'M' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
        d += 'Q' + (mx + nx * bow).toFixed(2) + ' ' + (my + ny * bow).toFixed(2) + ' ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2);
        d += 'Q' + b[0].toFixed(2) + ' ' + b[1].toFixed(2) + ' ' + p3[0].toFixed(2) + ' ' + p3[1].toFixed(2);
      }
      return d + 'Z';
    }
    var tri = roundTri([[12, 7], [35, 20], [12, 33]], 5.5, 1.2);
    var dot = document.createElementNS(NS, 'svg'), ring = document.createElementNS(NS, 'svg');
    dot.setAttribute('class', 'cur-dot'); dot.setAttribute('viewBox', '0 0 40 40');
    dot.innerHTML = grad.replace('{i}', 'd') + '<path d="' + tri + '" fill="url(#cg-d)"/>';
    ring.setAttribute('class', 'cur-ring'); ring.setAttribute('viewBox', '0 0 40 40');
    ring.innerHTML = grad.replace('{i}', 'r') + '<path class="cur-fill" d="' + tri + '" fill="url(#cg-r)"/><path d="' + tri + '" fill="none" stroke="url(#cg-r)" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
    dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring); document.body.appendChild(dot); doc.classList.add('has-cursor');
    var x = -100, y = -100, rx = -100, ry = -100, vx = 0, vy = 0, last = 0, raf = 0, seen = false;
    var sz = 1, tSz = 1, dsz = 1, tDsz = 1, ang = 0, down = false;
    var HOT = 'a, button, [role="slider"], input, label, summary, .w-bar, .fx-btn, .duo-frame';
    function loop(now) {
      var dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      // critically damped spring: the outline follows with no bounce
      // small sub-steps keep it stable even when frames come slowly
      for (var n = Math.ceil(dt / .004), h = dt / n, i = 0; i < n; i++) {
        var w = 24, ax = w * w * (x - rx) - 2 * w * vx, ay = w * w * (y - ry) - 2 * w * vy;
        vx += ax * h; vy += ay * h; rx += vx * h; ry += vy * h;
      }
      var k = 1 - Math.exp(-dt * 16); sz += (tSz - sz) * k; dsz += (tDsz - dsz) * k;
      var speed = Math.hypot(vx, vy), sp = Math.min(1, speed / 2400);
      // point where it is going while moving, settle back to the logo's own direction when it stops
      var want = speed > 220 ? Math.atan2(vy, vx) : 0, d = Math.atan2(Math.sin(want - ang), Math.cos(want - ang));
      ang += d * (1 - Math.exp(-dt * (speed > 220 ? 14 : 6)));
      var press = down ? .82 : 1;
      ring.style.transform = 'translate(' + (rx - 20).toFixed(1) + 'px,' + (ry - 20).toFixed(1) + 'px) rotate(' + ang.toFixed(3) + 'rad) scale(' + (sz * press * (1 + sp * .3)).toFixed(3) + ',' + (sz * press * (1 - sp * .18)).toFixed(3) + ')';
      dot.style.transform = 'translate(' + (x - 20) + 'px,' + (y - 20) + 'px) rotate(' + ang.toFixed(3) + 'rad) scale(' + (dsz * press).toFixed(3) + ')';
      raf = requestAnimationFrame(loop);
    }
    function state(el) {
      var hot = !!(el && el.closest && el.closest(HOT));
      doc.classList.toggle('cur-hot', hot); tSz = hot ? 1.45 : 1; tDsz = hot ? .55 : 1;
    }
    addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; rx = x; ry = y; vx = vy = 0; doc.classList.add('cur-in'); last = 0; raf = requestAnimationFrame(loop); }
      state(e.target);
    }, { passive: true });
    addEventListener('pointerdown', function () { down = true; });
    addEventListener('pointerup', function () { down = false; });
    document.addEventListener('mouseleave', function () { doc.classList.remove('cur-in'); seen = false; cancelAnimationFrame(raf); });
  }

  /* ---------- init ---------- */
  function start() {
    var want = 'en';
    var q = null;
    try { q = new URLSearchParams(location.search).get('lang'); } catch (e) {}
    // old links to ?lang=ar go to the Arabic page
    if (!AR_PAGE && q === 'ar') { location.replace('/ar/' + location.hash); return; }
    if (AR_PAGE) want = 'ar';
    else try { if (q === 'en') want = 'en'; else { var s = localStorage.getItem(STORE); if (s === 'ar') { location.replace('/ar/' + location.hash); return; } if (s === 'en') want = s; } } catch (e) {}
    $$('.lang button').forEach(function (b) { b.addEventListener('click', function () {
      var to = b.getAttribute('data-lang');
      if (to === 'en' && AR_PAGE) { try { localStorage.setItem(STORE, 'en'); } catch (e) {} location.href = '/'; return; }
      if (to === 'ar' && !AR_PAGE) { try { localStorage.setItem(STORE, 'ar'); } catch (e) {} location.href = '/ar/'; return; }
      setLang(to, true);
    }); });
    setLang(want, false);
    if (!location.hash || location.hash === '#top') scrollTo(0, 0);
    reveal(); heroFx(); how(); tour(); faq(); fetchVersion(); play(); widgets(); touches(); smoothScroll(); rail(); cursor(); duo(); headings(); tourPeek(); inPageLinks();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
