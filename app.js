/* Ahmed El-Gendy — Portfolio · app.js (v1.0)
   - EN/AR toggle (keys only — no text matching)
   - RTL switch
   - light reveal on scroll
*/
(function () {
  'use strict';

  var I18N = {
    en: {
      'meta.title': 'Ahmed El-Gendy — Junior Media Buyer · Meta Ads · Paid Social',
      'meta.desc': 'Junior Media Buyer in Mansoura, Egypt. One live Meta Ads campaign (EGP 1,000 → ROAS 24.85), three marketing plans for Egyptian and Saudi businesses.',
      'skip': 'Skip to content',
      'brand': 'Ahmed El-Gendy',
      'nav.work': 'Work',
      'nav.about': 'About',
      'nav.contact': 'Contact',
      'lang.label': 'العربية',
      'hero.kicker': 'Portfolio',
      'hero.name': 'Ahmed El-Gendy',
      'hero.role': 'Junior Media Buyer | Meta Ads | Paid Social',
      'hero.lead': 'I plan before I spend, and I keep the numbers honest. One live Meta campaign (EGP 1,000 → ROAS 24.85), three marketing plans for Egyptian and Saudi businesses, and the reasoning behind each decision.',
      'hero.cta1': 'See the work',
      'hero.cta2': 'Email me',
      'hero.note': 'Every number on this page is measured — or clearly labelled as a plan.',
      'stat1.lbl': 'ROAS on a live Meta Ads campaign (EGP 1,000 budget)',
      'stat2.lbl': 'dinner sets sold — EGP 24,850 in revenue',
      'stat3.lbl': 'Messenger conversations at EGP 10.20 each',
      'stat4.lbl': 'marketing plans for Egypt & Saudi businesses',
      'work.kicker': 'Selected work',
      'work.h2': 'One campaign that ran. Three plans that show how I think.',
      'w1.badge': 'Executed',
      'w1.title': 'Kamikaze — Meta Ads campaign',
      'w1.meta': 'Sep–Oct 2024 · EGP 1,000 budget · Egypt',
      'w1.text': 'A 7-day messaging campaign for an Egyptian dinnerware brand. 98 conversations, 7 dinner sets sold for EGP 24,850.',
      'w1.link': 'Read the case →',
      'w2.badge': 'Plan',
      'w2.title': 'Pyramids — Engineering · growth plan',
      'w2.meta': 'Sep 2026 · EGP 15,000 planned ad budget',
      'w2.text': 'A 12-week SOSTAC growth plan and a 16-post content strategy for an engineering firm (8 services).',
      'w3.badge': 'Plan',
      'w3.title': 'Mawajib — Saudi oud store',
      'w3.meta': 'Sep 2025 · SAR 500 ad budget per 10 days',
      'w3.text': 'A 3-month marketing and media plan with funnel budget allocation and a CAC target.',
      'w4.badge': 'Plan',
      'w4.title': 'Golden Fit — Saudi healthy food',
      'w4.meta': 'Mar 2025 · SAR 5,000 budget',
      'w4.text': 'A media plan split across four platforms, three audiences and one product line.',
      'case.kicker': 'Case study · Executed',
      'case.h2': 'Kamikaze — an EGP 1,000 test that sold 7 dinner sets',
      'c1.h': '1 · Context',
      'c1.p': 'An Egyptian dinnerware brand selling 31-piece sets at EGP 3,250 and EGP 3,950. Sales close in Facebook and Instagram messages: a buyer asks about a set, price and delivery, and the sale closes in the thread. The page started the campaign at 258 followers and 118 likes.',
      'c2.h': '2 · Problem',
      'c2.p': 'The brand had product photography and content people responded to, but no plan, no campaign and no measurement layer — so no decision could be made from data.',
      'c3.h': '3 · Goal',
      'c3.p': 'Prove that the mid-price dinner set could sell through Meta messaging on a sub-EGP 1,000 test. The metric was sales, not clicks.',
      'c4.h': '4 · Role',
      'c4.p': 'DEPI graduation project, team of 3. I co-built the SOSTAC plan, wrote the ad copy, co-ran the 7-day Meta campaign and analysed the results.',
      'c5.h': '5 · What I did',
      'c5.b1': 'Built a 66-page SOSTAC plan: situation analysis, 5S objectives, STP, three buyer personas, 4Ps and a content calendar.',
      'c5.b2': 'Chose a messaging objective because the account reported conversations, not purchases — so cost per conversation was the number to manage.',
      'c5.b3': 'Wrote the ad copy and co-ran one 7-day Meta campaign with a single hypothesis and an EGP 1,000 budget.',
      'c5.b4': 'Reported in two layers: the campaign report (spend, reach, clicks, conversations) and a page report covering follower growth and 30-day organic performance.',
      'c5.caption': 'Ad creative from the Kamikaze campaign (plan document, p. 44).',
      'c6.h': '6 · Result',
      'r1.lbl': 'ROAS',
      'r2.lbl': 'dinner sets sold',
      'r3.lbl': 'conversations',
      'r4.lbl': 'per conversation',
      'r5.lbl': 'reach',
      'r6.lbl': 'impressions',
      'r7.lbl': 'Facebook followers',
      'r8.lbl': 'Instagram followers (+20.8%)',
      'c6.note': 'Source: Kamikaze campaign report (plan document, pp. 52–54). The account had no purchase pixel; revenue is what was confirmed in conversation — it excludes returns and delivery cost.',
      'c7.h': '7 · Lesson',
      'c7.p': 'Objective first: with no purchase pixel, a messaging objective turned the sale into a number I could manage (cost per conversation). Next time: install a purchase pixel before the campaign so the result is platform-attributed.',
      'about.kicker': 'About',
      'about.h2': 'Media buyer based in Mansoura, Egypt.',
      'about.p1': 'I trained on Meta, Google, TikTok and Snapchat Ads through Thamra (Jan–Mar 2025) and completed the 6-month DEPI program (Egyptian MCIT, Apr–Oct 2024) on the Digital Marketing track.',
      'about.p2': "I write SOSTAC plans, do audience research, write ad copy and report on ROAS, CPA and CPL. I'm looking for remote media-buying roles in Egypt and the GCC.",
      'facts.loc.k': 'Location',
      'facts.loc.v': 'Mansoura, Egypt',
      'facts.lang.k': 'Languages',
      'facts.lang.v': 'Arabic (native) · English (professional working proficiency)',
      'facts.status.k': 'Status',
      'facts.status.v': 'Open to remote roles — Egypt & GCC',
      'skills.kicker': 'Skills & tools',
      'skills.h2': "What I've done, trained on, and planned.",
      'skills.h.1': 'Hands-on',
      'skills.h.2': 'Training',
      'skills.h.3': 'Planning & analysis',
      'skills.h.4': 'Tools',
      'chips.meta': 'Meta Ads Manager',
      'chips.setup': 'Campaign setup',
      'chips.copy': 'Ad copy',
      'chips.report': 'Reporting',
      'chips.google': 'Google Ads',
      'chips.tiktok': 'TikTok Ads',
      'chips.snap': 'Snapchat Ads',
      'chips.gtm': 'Google Tag Manager',
      'chips.pixel': 'Pixel setup',
      'chips.salla': 'Salla / Zid',
      'chips.sostac': 'SOSTAC planning',
      'chips.aud': 'Audience research',
      'chips.budget': 'Budget allocation',
      'chips.leads': 'Lead generation',
      'chips.kpi': 'KPI reporting (ROAS · CPA · CPC · CPL)',
      'chips.sheets': 'Google Sheets',
      'chips.excel': 'Excel',
      'chips.ai': 'AI-assisted research & content',
      'contact.kicker': 'Contact',
      'contact.h2': 'Open to remote media-buying roles in Egypt & the GCC.',
      'contact.p': 'Email is the fastest way to reach me.',
      'contact.cv': 'Download CV',
      'footer.left': '© 2026 Ahmed El-Gendy',
      'footer.right': 'Mansoura, Egypt'
    },

    ar: {
      'meta.title': 'أحمد الجندي — ميديا باير مبتدئ · إعلانات ميتا · Paid Social',
      'meta.desc': 'ميديا باير مبتدئ من المنصورة، مصر. حملة Meta حقيقية (1,000 ج → ROAS 24.85)، و3 خطط تسويق لشركات مصرية وسعودية.',
      'skip': 'تخطَّ إلى المحتوى',
      'brand': 'أحمد الجندي',
      'nav.work': 'الشغل',
      'nav.about': 'عني',
      'nav.contact': 'تواصل',
      'lang.label': 'English',
      'hero.kicker': 'بورتفوليو',
      'hero.name': 'أحمد الجندي',
      'hero.role': 'ميديا باير مبتدئ | إعلانات ميتا | Paid Social',
      'hero.lead': 'أخطّط قبل ما أصرف، وأحافظ على أرقامي صادقة. حملة ميتا حقيقية (1,000 ج → ROAS 24.85)، و3 خطط تسويق لشركات في مصر والسعودية، والسبب وراء كل قرار.',
      'hero.cta1': 'شوف الشغل',
      'hero.cta2': 'كلّمني بالإيميل',
      'hero.note': 'كل رقم في الصفحة دي له مصدر — أو مكتوب جنبه إنه خطة.',
      'stat1.lbl': 'ROAS على حملة ميتا حقيقية (ميزانية 1,000 ج)',
      'stat2.lbl': 'أطقم سفرة اتباعت — إيراد 24,850 ج',
      'stat3.lbl': 'محادثة ماسنجر بتكلفة 10.20 ج للمحادثة',
      'stat4.lbl': 'خطط تسويق لشركات في مصر والسعودية',
      'work.kicker': 'مختارات من الشغل',
      'work.h2': 'حملة واحدة اتنفذت. و3 خطط بتوضح طريقة تفكيري.',
      'w1.badge': 'منفَّذ',
      'w1.title': 'كاميكازي — حملة إعلانات ميتا',
      'w1.meta': 'سبتمبر–أكتوبر 2024 · ميزانية 1,000 ج · مصر',
      'w1.text': 'حملة رسائل لمدة 7 أيام لبراند أطقم سفرة مصري. 98 محادثة، و7 أطقم اتباعت بـ 24,850 ج.',
      'w1.link': 'اقرأ الحالة ←',
      'w2.badge': 'خطة',
      'w2.title': 'بيراميدز — شركة هندسية · خطة نمو',
      'w2.meta': 'سبتمبر 2026 · ميزانية إعلانات مخططة 15,000 ج',
      'w2.text': 'خطة نمو SOSTAC لمدة 12 أسبوع واستراتيجية محتوى 16 بوست لشركة هندسية (8 خدمات).',
      'w3.badge': 'خطة',
      'w3.title': 'مواجيب — متجر عود سعودي',
      'w3.meta': 'سبتمبر 2025 · ميزانية إعلانات 500 ريال لكل 10 أيام',
      'w3.text': 'خطة تسويق ووسائط لمدة 3 شهور، بتوزيع ميزانية على الـ funnel وهدف CAC.',
      'w4.badge': 'خطة',
      'w4.title': 'جولدن فت — أغذية صحية بالسعودية',
      'w4.meta': 'مارس 2025 · ميزانية 5,000 ريال',
      'w4.text': 'خطة وسائط موزّعة على 4 منصات، و3 شرائح جمهور، وخط منتج واحد.',
      'case.kicker': 'دراسة حالة · منفَّذ',
      'case.h2': 'كاميكازي — اختبار بـ 1,000 ج باع 7 أطقم',
      'c1.h': '1 · السياق',
      'c1.p': 'براند أطقم سفرة مصري بيبيع أطقم 31 قطعة بسعرين: 3,250 ج و3,950 ج. البيع بيتم في محادثات فيسبوك وإنستجرام: العميل يسأل عن الطقم والسعر والتوصيل، والصفقة تتقفل في المحادثة. الصفحة بدأت الحملة بـ 258 متابع و118 لايك.',
      'c2.h': '2 · المشكلة',
      'c2.p': 'البراند كان عنده تصوير منتجات ومحتوى بيتفاعل معاه الناس، بس مفيش خطة ولا حملة ولا طبقة قياس — فمفيش قرار كان ممكن يتبني على بيانات.',
      'c3.h': '3 · الهدف',
      'c3.p': 'إثبات إن الطقم في الفئة السعرية المتوسطة يقدر يتبيع من خلال رسائل ميتا في اختبار أقل من 1,000 ج. المقياس كان المبيعات، مش النقرات.',
      'c4.h': '4 · دوري',
      'c4.p': 'مشروع تخرج DEPI، فريق من 3. شاركت في بناء خطة SOSTAC، وكتبت نصوص الإعلان، وشاركت في إدارة حملة الـ 7 أيام، وحلّلت النتائج.',
      'c5.h': '5 · اللي عملته',
      'c5.b1': 'بنيت خطة SOSTAC من 66 صفحة: تحليل الموقف، أهداف 5S، التقسيم والاستهداف، 3 شخصيات مشترين، الـ 4Ps، وتقويم محتوى.',
      'c5.b2': 'اخترت هدف المراسلة لأن الحساب كان بيسجّل محادثات مش مشتريات — فتكلفة المحادثة كانت الرقم اللي بيتدار.',
      'c5.b3': 'كتبت نصوص الإعلان وشاركت في إدارة حملة ميتا واحدة لمدة 7 أيام بفرضية واحدة وميزانية 1,000 ج.',
      'c5.b4': 'قدّمت تقريرين: تقرير الحملة (الإنفاق والوصول والنقرات والمحادثات) وتقرير الصفحة لمتابعة نمو المتابعين والأداء العضوي لـ 30 يوم.',
      'c5.caption': 'تصميم إعلان من حملة كاميكازي (ملف الخطة، ص 44).',
      'c6.h': '6 · النتيجة',
      'r1.lbl': 'ROAS',
      'r2.lbl': 'طقم اتباع',
      'r3.lbl': 'محادثة',
      'r4.lbl': 'تكلفة المحادثة',
      'r5.lbl': 'وصول',
      'r6.lbl': 'ظهور',
      'r7.lbl': 'متابعي فيسبوك',
      'r8.lbl': 'متابعي إنستجرام (+20.8%)',
      'c6.note': 'المصدر: تقرير حملة كاميكازي (ملف الخطة، ص 52–54). الحساب مكنش فيه بكسل شراء؛ الإيراد هو اللي اتأكد في المحادثة — وما بيشملش المرتجعات ولا تكلفة التوصيل.',
      'c7.h': '7 · الدرس',
      'c7.p': 'الهدف الأول: من غير بكسل شراء، هدف المراسلة حوّل البيع لرقم أقدر أديره (تكلفة المحادثة). المرة الجاية: أركّب بكسل شراء قبل الحملة عشان النتيجة تتحسب من المنصة نفسها.',
      'about.kicker': 'عني',
      'about.h2': 'ميديا باير من المنصورة، مصر.',
      'about.p1': 'اتدربت على إعلانات Meta وGoogle وTikTok وSnapchat من خلال ثمرة (يناير–مارس 2025)، وخلّصت برنامج DEPI (وزارة الاتصالات المصرية، أبريل–أكتوبر 2024) لمدة 6 شهور في مسار التسويق الرقمي.',
      'about.p2': 'بكتب خطط SOSTAC، وبعمل بحث جمهور، وبكتب نصوص إعلانات، وبقدّم تقارير عن ROAS وCPA وCPL. بدوّر على وظائف ريموت في الميديا باينج في مصر والخليج.',
      'facts.loc.k': 'المكان',
      'facts.loc.v': 'المنصورة، مصر',
      'facts.lang.k': 'اللغات',
      'facts.lang.v': 'العربية (اللغة الأم) · الإنجليزية (مستوى احترافي)',
      'facts.status.k': 'الحالة',
      'facts.status.v': 'متاح لوظائف ريموت — مصر والخليج',
      'skills.kicker': 'المهارات والأدوات',
      'skills.h2': 'اللي عملته، واللي اتدربت عليه، واللي خططته.',
      'skills.h.1': 'تطبيق عملي',
      'skills.h.2': 'تدريب',
      'skills.h.3': 'تخطيط وتحليل',
      'skills.h.4': 'أدوات',
      'chips.meta': 'Meta Ads Manager',
      'chips.setup': 'إعداد حملات',
      'chips.copy': 'كتابة نصوص إعلانات',
      'chips.report': 'تقارير',
      'chips.google': 'Google Ads',
      'chips.tiktok': 'TikTok Ads',
      'chips.snap': 'Snapchat Ads',
      'chips.gtm': 'Google Tag Manager',
      'chips.pixel': 'إعداد البكسل',
      'chips.salla': 'سلة / زد',
      'chips.sostac': 'تخطيط SOSTAC',
      'chips.aud': 'بحث الجمهور',
      'chips.budget': 'توزيع الميزانية',
      'chips.leads': 'توليد العملاء المحتملين (Leads)',
      'chips.kpi': 'تقارير KPIs (ROAS · CPA · CPC · CPL)',
      'chips.sheets': 'Google Sheets',
      'chips.excel': 'Excel',
      'chips.ai': 'بحث ومحتوى بمساعدة الـ AI',
      'contact.kicker': 'تواصل',
      'contact.h2': 'متاح لوظائف ريموت في الميديا باينج في مصر والخليج.',
      'contact.p': 'الإيميل أسرع طريقة توصلي.',
      'contact.cv': 'حمّل الـ CV',
      'footer.left': '© 2026 أحمد الجندي',
      'footer.right': 'المنصورة، مصر'
    }
  };

  var STORAGE_KEY = 'aeg-lang';
  var btn = document.getElementById('langBtn');

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      var parts = el.getAttribute('data-i18n-attr').split(':');
      var attr = parts[0], key = parts[1];
      if (Object.prototype.hasOwnProperty.call(dict, key)) el.setAttribute(attr, dict[key]);
    });
    if (dict['meta.title']) document.title = dict['meta.title'];
    if (btn) btn.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function initialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || 'en').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }

  var current = initialLang();
  applyLang(current);

  if (btn) {
    btn.addEventListener('click', function () {
      current = current === 'en' ? 'ar' : 'en';
      applyLang(current);
    });
  }

  // Reveal on scroll (light motion)
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }
})();
