/* ==========================================================================
   NÉON MEDIA — Data Store
   يعمل الموقع بالكامل بدون باك اند: كل البيانات محفوظة في localStorage
   ويمكن مزامنتها اختياريًا مع Firebase Firestore من خلال assets/js/firebase-config.js
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'neonMediaStudio_v1';
  var SCHEMA_VERSION = 1;

  /* ------------------------------------------------------------------------
     البيانات الافتراضية — يمكن تعديل كل شيء من لوحة التحكم
     ------------------------------------------------------------------------ */
  var DEFAULTS = {
    version: SCHEMA_VERSION,
    updatedAt: null,
    campaignsMigrated: false,
    settings: {
      siteName: 'هشام السيد',
      brandLatin: 'NEON MEDIA',
      tagline: 'استوديو التسويق الرقمي والإبداع البصري',
      logo: 'assets/img/logo.svg',
      favicon: 'assets/img/logo.svg',
      ownerName: 'م. هشام السيد',
      ownerTitle: 'مؤسس نِيون ميديا · مدير الإبداع',
      ownerPhoto: 'assets/img/owner-hesham.jpg',
      heroKicker: 'استوديو إبداعي · تسويق رقمي · محتوى',
      heroTitle1: 'نصنع علامات',
      heroTitleAccent: 'تلمع في النور',
      heroText: 'من أول فكرة لحد آخر انطباع… نبنِي لك حضورًا رقميًا متكاملًا: هوية، محتوى، تصوير، إعلانات، وموقع يجذب عملاءك. كله تحت سقف واحد.',
      heroRoles: ['مدير إبداع', 'خبير تسويق رقمي', 'مصمم جرافيك', 'صانع محتوى', 'مصور منتجات'],
      cvShort: 'أكثر من 8 سنوات في تحويل الأفكار إلى علامات تجارية يتحدث عنها الناس. متخصص في استراتيجيات السوشيال ميديا، الهوية البصرية، والحملات الإعلانية التي تحقق أرقامًا حقيقية.',
      skills: ['الهوية البصرية', 'استراتيجية المحتوى', 'إدارة السوشيال', 'الإعلانات المدفوعة', 'التصوير', 'UI/UX'],
      audiences: ['كافيهات', 'مطاعم', 'محلات أسماك', 'وكالات', 'ورش', 'مكتبات', 'شركات', 'مصانع', 'قاعات أفراح', 'عقارات', 'متاجر إلكترونية', 'مراكز تجميل', 'صيدليات', 'مخابز', 'مراكز تعليمية', 'فنادق', 'متاجر ملابس', 'معارض أثاث'],
      aboutTitle: 'أكثر من مجرد استوديو… شريكك في النمو',
      aboutKicker: 'نبذة عنا',
      aboutText: 'بدأت الحكاية من شغف بالتفاصيل، وإيمان إن أي مشروع صغير يستحق حضورًا كبيرًا. في نِيون ميديا بنحوّ الأفكار إلى هوية بصرية ومحتوى يلامس الناس، مش مجرد تصاميم تُنشر وتُنسى.\n\nنعمل مع الكافيهات والمطاعم والمحلات والشركات والمصانع والقاعات… كل من يريد أن يُرى ويُتذكّر. نجمع بين الاستراتيجية والإبداع والتصوير والإعلانات، ونقيس كل خطوة بأرقام واضحة.\n\nهدفنا بسيط: أن يتحول مشروعك إلى علامة يتحدث عنها عملاؤك، وأن تنمو مبيعاتك بخطة مدروسة لا بالحظ.',
      aboutHighlights: ['فريق متعدد التخصصات', 'تسليم في المواعيد', 'تعديلات حتى الرضا', 'تقارير وأرقام واضحة'],
      mission: 'أن نمنح كل مشروع — مهما كان حجمه — حضورًا بصريًا ورقميًا ينافس الكبار.',
      vision: 'أن نكون الاستوديو العربي الأول الذي يربط الإبداع بالنتائج القابلة للقياس.',
      aboutImage: 'assets/img/about.svg',
      phone: '+201017908893',
      phoneDisplay: '01017908893',
      whatsapp: '201017908893',
      email: 'pro.heshamelsayed@gmail.com',
      address: 'مصر - الدقهلية',
      mapUrl: 'https://maps.google.com/?q=%D8%A7%D9%84%D8%AF%D9%82%D9%87%D9%84%D9%8A%D8%A9%2C+%D9%85%D8%B5%D8%B1',
      workingHours: 'السبت – الخميس · 10 ص – 8 م',
      socials: {
        instagram: 'https://www.instagram.com/pro.heshamelsayed/',
        tiktok: 'https://www.tiktok.com/@pro.hesham?lang=ar',
        facebook: 'https://www.facebook.com/Eng.HeshamElsayed/',
        snapchat: '',
        youtube: '',
        linkedin: '',
        behance: 'https://www.behance.net/HE-Aldesigner'
      },
      stats: [
        { value: 120, suffix: '+', label: 'مشروع منجز' },
        { value: 85, suffix: '+', label: 'عميل سعيد' },
        { value: 8, suffix: '+', label: 'سنوات خبرة' },
        { value: 98, suffix: '%', label: 'نسبة رضا' }
      ],
      quranEnabled: true,
      quranAutoplay: true,
      quranTitle: 'آية الكرسي — الشيخ مشاري العفاسي',
      quranUrl: 'https://everyayah.com/data/Alafasy_128kbps/002255.mp3',
      quranLocalUrl: 'assets/audio/quran.mp3',
      quranMode: 'first-visit',
      quranPages: 'all',
      quranVolume: 55,
      quranBismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      quranGateText: 'نبدأ يومنا بآية من القرآن الكريم، ثم نصنع لك حضورًا يخطف الأنظار.',
      quranWelcomeTitle: 'أهلًا بك في نِيون ميديا',
      announcement: 'عرض الافتتاح · خصم 15% على باقة إدارة السوشيال ميديا — لفترة محدودة',
      announcementLink: '#packages',
      announcementEnabled: true,
      currency: 'ج.م',
      countries: [
        { code: 'EG', nameAr: 'مصر', nameEn: 'Egypt', currency: 'EGP', symbol: 'ج.م', rate: 1, enabled: true, primary: true },
        { code: 'SA', nameAr: 'السعودية', nameEn: 'Saudi Arabia', currency: 'SAR', symbol: 'ر.س', rate: 0.08, enabled: true, primary: false },
        { code: 'AE', nameAr: 'الإمارات', nameEn: 'UAE', currency: 'AED', symbol: 'د.إ', rate: 0.09, enabled: true, primary: false }
      ],
      activeCountry: 'EG',
      orderNumberPrefix: 'HE-',
      orderStartNumber: 1001,
      orderNumberPadding: 4,
      vatEnabled: false,
      vatRate: 14,
      pushEnabled: false,
      pushTopic: '',
      adminTotpEnabled: false,
      adminTotpSecret: '',
      taxNumber: '',
      taxFilingFrequency: 'monthly',
      taxFilingAutoRemind: true,
      taxLastFiledAt: '',
      invoiceNote: 'هذا إيصال إلكتروني صادر من {siteName} — الطلب رقم {orderNo}. الدفع الإلكتروني متاح بالطرق المتفق عليها (إنستاباي، فودافون كاش، تحويل بنكي أو رابط دفع آمن)، ولا نطلب بيانات بطاقة داخل الموقع.',
      accent: 'cyan',
    useCustomColors: false,
    accentColor: '',
    accentSecondary: '',
      defaultTheme: 'dark',
      seoTitle: 'نِيون ميديا | تسويق رقمي · سوشيال ميديا · تصوير · تصميم',
      seoDescription: 'استوديو نِيون ميديا: تصميم جرافيك، إدارة سوشيال ميديا، تصوير منتجات وعقارات، تصميم مواقع ومنيوهات تفاعلية، تسويق إلكتروني وعقاري، دعوات إلكترونية ومطبوعات. اطلب خدمتك الآن.',
      seoKeywords: 'تصميم جرافيك، تسويق رقمي، هوية بصرية، تصوير منتجات، إدارة سوشيال ميديا، تصميم مواقع، نِيون ميديا',
      seoAuthor: 'هشام السيد',
      seoRobots: 'index, follow',
      seoCanonical: '',
      seoOgTitle: 'نِيون ميديا | تسويق رقمي · سوشيال ميديا · تصوير · تصميم',
      seoOgDescription: 'استوديو نِيون ميديا: تصميم جرافيك، إدارة سوشيال ميديا، تصوير منتجات وعقارات، تصميم مواقع ومنيوهات تفاعلية.',
      seoOgImage: '',
      seoTwitterCard: 'summary_large_image',
      paymentNote: 'الدفع الإلكتروني متاح (إنستاباي، فودافون كاش، تحويل بنكي أو رابط دفع آمن)، لا نطلب بيانات بطاقة داخل الموقع',
      onlinePaymentEnabled: true,
    videoEnabled: true,
    videoUrl: '',
    videoKicker: 'عرض مرئي',
    videoTitle: 'شاهد',
    videoTitleAccent: 'أعمالنا في 60 ثانية',
    videoText: 'لمحة سريعة عن ما نقدمه — من الهوية إلى الإعلانات، من التصوير إلى التسويق.',
      ordersEnabled: true,
      maintenanceEnabled: false,
      maintenanceTitle: 'الموقع في صيانة مؤقتة',
      maintenanceMessage: 'بنحدّث الموقع حاليًا علشان نرجعلكم بشكل أفضل. جرّب مرة تانية قريبًا أو تواصل معنا مباشرة على واتساب.',
      maintenanceCta: 'تواصل على واتساب',
      showAdminLink: false,
      heroBadge: 'متاح لمشاريع جديدة',
      availableNow: true,
      availableNowTitle: 'متاح للعمل الآن',
      availableNowSub: 'نستقبل مشاريع جديدة',
      footerNote: 'نصنع أفكارًا تُرى، ونتائج تُقاس.',
      aboutBadge: 'شغف + استراتيجية',
      aboutYears: '8+',
      audienceTitle: 'لمن نُصمّم الحضور؟',
      audienceText: 'نخدم كل مشروع يستحق أن يُرى ويُتذكّر — من الكافيه الصغير للشركة الكبيرة.',
      servicesKicker: 'خدماتنا',
      servicesTitle: 'كل ما تحتاجه علامتك',
      servicesTitleAccent: 'تحت سقف واحد',
      servicesText: 'من الهوية والتصميم للتصوير والإعلانات والمواقع… اختر الخدمة اللي تناسب مرحلتك، وإحنا نكمل الباقي.',
      packagesKicker: 'باقات شهرية',
      packagesTitle: 'باقات مصممة',
      packagesTitleAccent: 'لتنمو معك',
      packagesText: 'إدارة سوشيال ميديا متكاملة بأسعار واضحة. تقدر تبدأ بباقة وتطورها في أي وقت حسب احتياج مشروعك.',
      worksKicker: 'أعمالنا',
      worksTitle: 'مشاريع',
      worksTitleAccent: 'تتكلم عن نفسها',
      worksText: 'مختارات من الهويات والتصاميم والتصوير والحملات اللي صنعناها لعلامات في مجالات مختلفة.',
      processKicker: 'طريقة العمل',
      processTitle: 'من الفكرة',
      processTitleAccent: 'للتسليم',
      processText: 'خطوات واضحة وشفافة، وانت على اطلاع بكل مرحلة.',
      clientsKicker: 'عملاؤنا',
      clientsTitle: 'ثقة تُبنى',
      clientsTitleAccent: 'بالنتائج',
      clientsText: 'أكثر من 85 عميلًا في مصر والخليج اختاروا نِيون ميديا ليكونوا جزءًا من حكايتهم.',
      paymentKicker: 'الدفع الإلكتروني',
      paymentTitle: 'ادفع',
      paymentTitleAccent: 'بالطريقة اللي تريحك',
      paymentText: 'طرق دفع متعددة وآمنة. اختر الطريقة المناسبة، وأكد طلبك على واتساب قبل بدء التنفيذ.',
      faqKicker: 'أسئلة شائعة',
      faqTitle: 'إجابات',
      faqTitleAccent: 'لأهم أسئلتك',
      faqText: 'وإذا كان سؤالك مش هنا، ابعتلنا على واتساب وهنجاوبك فورًا.',
      contactKicker: 'الاتصال والمساعدة',
      contactTitle: 'خلّينا نبدأ',
      contactTitleAccent: 'مشروعك',
      contactText: 'ابعتلنا تفاصيل مشروعك، أو كلمنا مباشرة على واتساب. عادة نرد خلال ساعات العمل.',
      contactPageKicker: 'نحن هنا من أجلك',
      contactPageTitle: 'خلّينا نبدأ',
      contactPageTitleAccent: 'مشروعك',
      contactPageText: 'سؤال، فكرة، أو طلب عرض سعر؟ تواصل معنا بالطريقة اللي تناسبك. فريق نِيون ميديا جاهز لمساعدتك.',
      contactChannelsTitle: 'قنوات التواصل المباشر',
      contactHoursTitle: 'ساعات العمل',
      contactFormTitle: 'أرسل لنا تفاصيل مشروعك',
      contactMapVisible: true,
      quickFaqTitle: 'أسئلة',
      quickFaqTitleAccent: 'سريعة',
      promoEnabled: false,
      promoKicker: 'عرض خاص',
      promoTitle: 'خصم 20% على باقة إدارة السوشيال ميديا',
      promoText: 'لفترة محدودة — احجز باقتك الآن واستفد من العرض.',
      promoCode: 'NEON20',
      promoCta: 'احجز العرض',
      promoLink: '#packages',
      promoImage: '',
      promoStart: '',
      promoEnd: '',
      promoDismissible: true,
      welcomePopupEnabled: false,
      welcomePopupTitle: 'أهلًا بك في نِيون ميديا',
      welcomePopupText: 'استوديو متكامل للتسويق الرقمي والتصميم والتصوير. خلّينا نصنع لعلامتك حضورًا يليق بها.',
      welcomePopupImage: '',
      welcomePopupCta: 'ابدأ مشروعك',
      welcomePopupLink: '#contact',
      welcomePopupDelay: 2,
      welcomePopupFrequency: 'once',
      notificationsEnabled: true,
      reviewsEnabled: true,
      reviewsAutoApprove: false,
      siteReviewsEnabled: true,
      loyaltyEnabled: true,
      loyaltyPointsPerCurrency: 0.1,
      loyaltyPointValue: 1,
      loyaltyMinRedeem: 100,
      loyaltyWelcomePoints: 0,
      loyaltyLabel: 'نقاط نيون',
      adminPasswordHash: ''
    },
    services: [
      {
        id: 'srv-graphic',
        title: 'تصميم الجرافيك',
        category: 'تصميم',
        icon: 'palette',
        short: 'شعارات وهويات بصرية وتصاميم إعلانية بروح عصرية تليق بعلامتك.',
        description: 'نبني لك هوية بصرية متكاملة تبدأ من الشعار وتصل لكل نقطة يراها عميلك. دراسة للسوق والمنافسين، اختيار ألوان وخطوط مدروسة، وتطبيقات كاملة على السوشيال والمطبوعات.',
        price: 1200,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '3 – 7 أيام',
        features: ['شعار احترافي (3 مقترحات)', 'نظام ألوان وخطوط', 'تطبيقات الهوية', 'ملفات جاهزة للطباعة'],
        badge: 'الأكثر طلبًا',
        active: true,
        featured: true,
        order: 1,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:00:00.000Z'
      },
      {
        id: 'srv-social-design',
        title: 'تصميمات السوشيال ميديا',
        category: 'سوشيال ميديا',
        icon: 'instagram',
        short: 'تصاميم شهرية متنوعة، موحدة الهوية، تجذب التوقف والتفاعل.',
        description: 'باقة تصاميم شهرية لمنصاتك: بوستات، ستوريز، أغلفة هايلايت، وقوالب متحركة. كل تصميم يخدم رسالة واضحة ويبني صورة احترافية لعلامتك.',
        price: 900,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'تسليم أسبوعي',
        features: ['12 تصميم شهريًا', 'تصميم ستوري وهايلايت', 'كتابة نصوص بسيطة', 'تعديلات مرنة'],
        badge: '',
        active: true,
        featured: true,
        order: 2,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:01:00.000Z'
      },
      {
        id: 'srv-product-photo',
        title: 'تصوير المنتجات',
        category: 'تصوير',
        icon: 'camera',
        short: 'صور منتجات بإضاءة احترافية وتفاصيل تبيع، جاهزة للمتاجر والإعلانات.',
        description: 'جلسة تصوير احترافية لمنتجاتك بخلفيات وأضاءة مدروسة، مع معالجة لونية دقيقة. مناسبة للمتاجر الإلكترونية، المطاعم، مستحضرات التجميل والمشروبات.',
        price: 750,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 4 أيام',
        features: ['10 صور نهائية', 'معالجة لونية احترافية', 'خلفيات متعددة', 'مقاسات جاهزة للسوشيال'],
        badge: '',
        active: true,
        featured: false,
        order: 3,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:02:00.000Z'
      },
      {
        id: 'srv-web-menu',
        title: 'إنشاء منيو تفاعلي على الويب',
        category: 'ويب',
        icon: 'menu',
        short: 'قائمة طعام إلكترونية أنيقة تعمل بكود QR وتُحدَّث في لحظات.',
        description: 'منيو رقمي سريع ومتجاوب مع الموبايل، بعرض شهي للأطباق والأسعار. يمكن تحديث الأصناف بنفسك، وربطه بواتساب للطلبات، وإضافة QR كود جاهز للطباعة.',
        price: 1800,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '4 – 6 أيام',
        features: ['منيو متجاوب وسريع', 'QR كود جاهز للطباعة', 'تحديث الأصناف بسهولة', 'ربط الطلبات بواتساب'],
        badge: 'جديد',
        active: true,
        featured: true,
        order: 4,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:03:00.000Z'
      },
      {
        id: 'srv-barcode',
        title: 'صناعة الباركود لكل احتياجاتك',
        category: 'أخرى',
        icon: 'barcode',
        short: 'باركود وQR احترافي للمنتجات، الفواتير، المنيو والبطاقات.',
        description: 'نصمم وننشئ باركود وQR كود بأعلى دقة للطباعة، مع إمكانية إضافة شعارك وألوانك. مناسب للمنتجات، المخزون، الفواتير، المنيو، والدعوات.',
        price: 250,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '24 – 48 ساعة',
        features: ['باركود أو QR مخصص', 'دقة طباعة عالية', 'تصميم بهوية علامتك', 'ملفات PNG / SVG / PDF'],
        badge: '',
        active: true,
        featured: false,
        order: 5,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:04:00.000Z'
      },
      {
        id: 'srv-google-maps',
        title: 'متابعة وردود جوجل ماب',
        category: 'تسويق',
        icon: 'map',
        short: 'إدارة تقييماتك على خرائط جوجل وردود احترافية تحمي سمعتك.',
        description: 'نراقب تقييمات عملائك على Google Maps ونرد عليها بأسلوب احترافي، نطلب التقييمات الإيجابية، ونتعامل مع الملاحظات بطريقة تبني الثقة وتُحسّن ظهورك محليًا.',
        price: 600,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'خدمة شهرية',
        features: ['ردود احترافية على التقييمات', 'تحسين ظهور النشاط', 'تقارير شهرية', 'إدارة الأزمات والملاحظات'],
        badge: '',
        active: true,
        featured: false,
        order: 6,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:05:00.000Z'
      },
      {
        id: 'srv-content',
        title: 'صناعة المحتوى والأفكار',
        category: 'سوشيال ميديا',
        icon: 'content',
        short: 'أفكار وسكريبتات ومحتوى يبني علاقة حقيقية مع جمهورك.',
        description: 'نضع خطة محتوى شهرية مبنية على أهدافك وجمهورك: أفكار بوستات، ريلز، نصوص إعلانية، وسكريبتات فيديو بلغة علامتك. المحتوى الذي يجعل الناس تتوقف وتتفاعل وتشتري.',
        price: 1000,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'تسليم شهري',
        features: ['خطة محتوى شهرية', '15 فكرة وسكريبت', 'نصوص إعلانية', 'هاشتاجات ووصف'],
        badge: '',
        active: true,
        featured: false,
        order: 7,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:06:00.000Z'
      },
      {
        id: 'srv-social-management',
        title: 'إدارة مواقع السوشيال ميديا',
        category: 'سوشيال ميديا',
        icon: 'social',
        short: 'إدارة كاملة لإنستجرام، تيك توك وسناب شات من التخطيط للنشر والتفاعل.',
        description: 'فريق متكامل يدير حضورك الرقمي: خطة محتوى، تصميم، مونتاج، جدولة نشر، ردود على الرسائل، ومتابعة الأداء. أنت تركز في مشروعك، ونحن نصنع الضجة.',
        price: 2500,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'باقة شهرية',
        features: ['إدارة منصتين أو أكثر', 'محتوى وتصاميم شهرية', 'جدولة ونشر وردود', 'تقرير أداء شهري'],
        badge: 'الأكثر قيمة',
        active: true,
        featured: true,
        order: 8,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:07:00.000Z'
      },
      {
        id: 'srv-digital-marketing',
        title: 'التسويق الإلكتروني',
        category: 'تسويق',
        icon: 'ads',
        short: 'حملات مدفوعة مدروسة تجلب لك عملاء حقيقيين بأقل تكلفة.',
        description: 'استراتيجية تسويق متكاملة: تحديد الجمهور، بناء الحملات على فيسبوك وإنستجرام وجوجل وتيك توك، اختبار الإعلانات، تحسين التكلفة، وتقارير شفافة بالنتائج.',
        price: 2000,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'خدمة شهرية',
        features: ['إعداد الحملات والإعلانات', 'استهداف دقيق', 'A/B Testing', 'تقارير أسبوعية'],
        badge: '',
        active: true,
        featured: true,
        order: 9,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:08:00.000Z'
      },
      {
        id: 'srv-realestate-marketing',
        title: 'التسويق العقاري',
        category: 'تسويق',
        icon: 'building',
        short: 'خطط تسويقية للمشروعات العقارية تجذب مستثمرين ومشترين جادين.',
        description: 'نسوّق وحداتك ومشروعاتك العقارية بمنظومة متكاملة: هوية إعلانية، محتوى بصري، جولات مرئية، وحملات مستهدفة لمشتري العقار. مع متابعة العملاء المحتملين حتى المعاينة.',
        price: 3000,
        priceNote: 'يبدأ من',
        unit: '/ شهر',
        duration: 'باقة شهرية',
        features: ['استراتيجية تسويق عقاري', 'محتوى وجولات بصرية', 'حملات لجمهور مستهدف', 'إدارة العملاء المحتملين'],
        badge: '',
        active: true,
        featured: false,
        order: 10,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:09:00.000Z'
      },
      {
        id: 'srv-realestate-photo',
        title: 'التصوير العقاري',
        category: 'تصوير',
        icon: 'camera-home',
        short: 'تصوير احترافي للوحدات والمشروعات العقارية يبرز المساحات والتفاصيل.',
        description: 'جولة تصوير داخلية وخارجية للوحدات والعقارات، بإضاءة وتكوين احترافي. صور وفيديوهات تصلح للإعلانات، المنصات العقارية، والجولات الافتراضية.',
        price: 1500,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 5 أيام',
        features: ['تصوير داخلي وخارجي', 'معالجة احترافية للصور', 'فيديو جولة قصير', 'مقاسات لكل المنصات'],
        badge: '',
        active: true,
        featured: false,
        order: 11,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:10:00.000Z'
      },
      {
        id: 'srv-food-photo',
        title: 'تصوير الكافيهات والمطاعم',
        category: 'تصوير',
        icon: 'food',
        short: 'صور أطباق ومشروبات تفتح الشهية وتملأ تعليقات عملائك.',
        description: 'جلسة تصوير داخل المكان أو للأطباق والمشروبات بإضاءة سينمائية. نصنع صورًا ومقاطع قصيرة تصلح للمنيو والإعلانات والسوشيال، وتجعل الناس تحجز طاولة.',
        price: 1200,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 4 أيام',
        features: ['تصوير أطباق ومشروبات', 'تصوير المكان', 'ريلز قصيرة', 'معالجة لونية سينمائية'],
        badge: 'مميز',
        active: true,
        featured: true,
        order: 12,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:11:00.000Z'
      },
      {
        id: 'srv-einvoice',
        title: 'إنشاء وتصميم فاتورة إلكترونية',
        category: 'ويب',
        icon: 'invoice',
        short: 'فواتير احترافية بهوية علامتك، جاهزة للإرسال والطباعة.',
        description: 'نصمم قالب فاتورة إلكترونية أنيق يعكس هوية نشاطك، مع حقول واضحة للضرائب والخصومات. يُسلَّم كملف PDF قابل للتعديل أو صفحة ويب لإصدار الفواتير.',
        price: 700,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 4 أيام',
        features: ['تصميم بهوية العلامة', 'حقول ضريبة وخصم', 'نسخة PDF قابلة للتعديل', 'نسخة ويب اختيارية'],
        badge: '',
        active: true,
        featured: false,
        order: 13,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:12:00.000Z'
      },
      {
        id: 'srv-wedding',
        title: 'دعوات الزفاف الإلكترونية',
        category: 'ويب',
        icon: 'invitation',
        short: 'دعوة زفاف تفاعلية أنيقة برابط خاص، خريطة، وعدّ تنازلي.',
        description: 'دعوة إلكترونية تُرسل برابط واحد: أسماء العروسين، الموعد بعدّاد تنازلي، الموقع على الخريطة، تأكيد الحضور، وموسيقى خفيفة. ذكرى تليق بيومكم.',
        price: 500,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 3 أيام',
        features: ['تصميم مخصص', 'رابط مشاركة أنيق', 'خريطة وعدّ تنازلي', 'تأكيد الحضور'],
        badge: '',
        active: true,
        featured: false,
        order: 14,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:13:00.000Z'
      },
      {
        id: 'srv-advertising',
        title: 'خدمات الدعاية والإعلان',
        category: 'تسويق',
        icon: 'megaphone',
        short: 'حملات دعائية متكاملة من الفكرة للتنفيذ، أونلاين وأوفلاين.',
        description: 'نخطط وننفذ حملات دعاية وإعلان متكاملة: رسالة إعلانية، سيناريو، تصميم، إنتاج، واختيار القنوات المناسبة. حملة تترك أثرًا لا مجرد إعلان يمر.',
        price: 1000,
        priceNote: 'يبدأ من',
        unit: '',
        duration: 'حسب الحملة',
        features: ['فكرة وسيناريو إعلاني', 'تصميم وتنفيذ', 'إدارة الحملة', 'قياس النتائج'],
        badge: '',
        active: true,
        featured: false,
        order: 15,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:14:00.000Z'
      },
      {
        id: 'srv-print',
        title: 'تصميم المطبوعات',
        category: 'مطبوعات',
        icon: 'print',
        short: 'بنرات، استيكرات، فلكس، أكواب، كروت شخصية وكل مطبوعاتك.',
        description: 'تصميم جميع المطبوعات الدعائية بهوية علامتك: بنرات، استيكر، فلكس، أوراق رسمية، أختام، مجات، كروت شخصية، أكياس وعلب. ملفات جاهزة للمطبعة بدقة عالية.',
        price: 600,
        priceNote: 'يبدأ من',
        unit: '',
        duration: '2 – 5 أيام',
        features: ['تصميم بأي مقاس', 'ملفات طباعة CMYK', 'معاينة قبل التنفيذ', 'تنسيق مع المطبعة'],
        badge: '',
        active: true,
        featured: false,
        order: 16,
        image: '',
        paymentLink: '',
        createdAt: '2026-01-01T10:15:00.000Z'
      }
    ],
    works: [
      {
        id: 'work-brand',
        title: 'هوية بصرية — كافيه نون',
        category: 'هوية بصرية',
        image: 'assets/img/works/work-brand.svg',
        description: 'هوية متكاملة لكافيه نون: شعار، ألوان، تغليف، وقائمة طعام بروح دافئة وعصرية.',
        client: 'كافيه نون',
        year: '2026',
        tags: ['شعار', 'هوية', 'تغليف'],
        featured: true,
        active: true
      },
      {
        id: 'work-social',
        title: 'حملة محتوى — سوشيال ميديا',
        category: 'سوشيال ميديا',
        image: 'assets/img/works/work-social.svg',
        description: 'باقة تصميم ومحتوى شهرية رفعت التفاعل 320% خلال 60 يومًا.',
        client: 'مطعم بحر',
        year: '2026',
        tags: ['تصميم', 'محتوى', 'ريلز'],
        featured: true,
        active: true
      },
      {
        id: 'work-product',
        title: 'تصوير منتجات — NOOR',
        category: 'تصوير',
        image: 'assets/img/works/work-product.svg',
        description: 'جلسة تصوير عطر فاخر بإضاءة ملونة ومعالجة دقيقة للتفاصيل.',
        client: 'NOOR Parfum',
        year: '2025',
        tags: ['تصوير', 'منتج', 'إعلان'],
        featured: true,
        active: true
      },
      {
        id: 'work-menu',
        title: 'منيو تفاعلي — قائمة طعام رقمية',
        category: 'ويب',
        image: 'assets/img/works/work-menu.svg',
        description: 'منيو ويب سريع بكود QR، قابل للتحديث وربط الطلبات بواتساب.',
        client: 'مطعم الأصيل',
        year: '2026',
        tags: ['QR', 'منيو', 'ويب'],
        featured: true,
        active: true
      },
      {
        id: 'work-ads',
        title: 'حملة إعلانية — نمو 64%',
        category: 'تسويق',
        image: 'assets/img/works/work-ads.svg',
        description: 'حملة إعلانات مدفوعة متعددة القنوات حققت نموًا في التحويلات بنسبة 64%.',
        client: 'مكتبة المعرفة',
        year: '2025',
        tags: ['إعلانات', 'تحليل', 'نمو'],
        featured: true,
        active: true
      },
      {
        id: 'work-realestate',
        title: 'تسويق عقاري — Residence',
        category: 'تسويق',
        image: 'assets/img/works/work-realestate.svg',
        description: 'منظومة تسويق بصري لمشروع سكني فاخر: هوية، تصوير، وحملات مستهدفة.',
        client: 'الإعمار للتطوير',
        year: '2026',
        tags: ['عقار', 'تصوير', 'حملة'],
        featured: true,
        active: true
      },
      {
        id: 'work-wedding',
        title: 'دعوة زفاف إلكترونية',
        category: 'ويب',
        image: 'assets/img/works/work-wedding.svg',
        description: 'دعوة رقمية أنيقة بتصميم مخصص، عدّ تنازلي وخريطة تفاعلية.',
        client: 'سارة & كريم',
        year: '2025',
        tags: ['دعوة', 'تصميم', 'تفاعلي'],
        featured: true,
        active: true
      },
      {
        id: 'work-print',
        title: 'مطبوعات — كروت وتغليف',
        category: 'مطبوعات',
        image: 'assets/img/works/work-print.svg',
        description: 'حزمة مطبوعات متكاملة: كروت شخصية، استيكرات، مجات وملفات طباعة.',
        client: 'نِيون ميديا',
        year: '2026',
        tags: ['كروت', 'استيكر', 'طباعة'],
        featured: true,
        active: true
      }
    ],
    testimonials: [
      {
        id: 'test-1',
        name: 'كريم الشريف',
        role: 'صاحب كافيه نون',
        company: 'كافيه نون',
        text: 'أول مرة أشوف كافيه بتاعنا بالشكل ده. التصوير والمحتوى غيّروا نظرة الناس للمكان، والحجوزات زادت بشكل ملحوظ خلال أول شهر.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      },
      {
        id: 'test-2',
        name: 'منى عبد الرحمن',
        role: 'مديرة تسويق',
        company: 'مطعم بحر',
        text: 'فريق يفهم بسرعة، ويسلّم قبل الميعاد. الريلز اللي اتعملت وصلت لأرقام ماكناش متوقعينها، وردود العملاء على الأكل بقت أحلى.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      },
      {
        id: 'test-3',
        name: 'كريم جمال',
        role: 'مدير مبيعات',
        company: 'الإعمار للتطوير',
        text: 'التسويق العقاري محتاج لغة مختلفة، وده اللي لقيته عند نِيون. العملاء اللي وصلونا كانوا جادين فعلًا، مش مجرد أرقام على الورق.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      },
      {
        id: 'test-4',
        name: 'سارة فؤاد',
        role: 'صاحبة مكتبة',
        company: 'مكتبة المعرفة',
        text: 'كنت فاكرة إن المكتبات مش محتاجة سوشيال ميديا. بعد شهرين من الإدارة والمحتوى، بقى عندنا عملاء بيجوا من الإنترنت كل يوم.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      },
      {
        id: 'test-5',
        name: 'محمود عادل',
        role: 'مدير مصنع',
        company: 'مصنع الأصيل',
        text: 'صمموا لنا كتالوج، فواتير، وهوية كاملة للمصنع. الشغل منظم جدًا والملفات كانت جاهزة للمطبعة من أول مرة.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      },
      {
        id: 'test-6',
        name: 'نور حسن',
        role: 'صاحبة قاعة',
        company: 'قاعة النور',
        text: 'الدعوات الإلكترونية كانت لمسة جميلة جدًا، والعملاء بيقولولنا إنها أسهل وأجمل من الدعوات الورقية. شكرًا لكل التفاصيل.',
        rating: 5,
        avatar: '',
        featured: true,
        active: true
      }
    ],
    clients: [
      { id: 'client-1', name: 'كافيه نون', logo: '', url: '', order: 1, active: true },
      { id: 'client-2', name: 'مطعم بحر', logo: '', url: '', order: 2, active: true },
      { id: 'client-3', name: 'الإعمار للتطوير', logo: '', url: '', order: 3, active: true },
      { id: 'client-4', name: 'مكتبة المعرفة', logo: '', url: '', order: 4, active: true },
      { id: 'client-5', name: 'قاعة النور', logo: '', url: '', order: 5, active: true },
      { id: 'client-6', name: 'NOOR Parfum', logo: '', url: '', order: 6, active: true }
    ],
    packages: [
      {
        id: 'pkg-start',
        name: 'باقة البداية',
        subtitle: 'للمشاريع الصغيرة اللي عايزة تبدأ صح',
        price: 1999,
        period: '/ شهر',
        badge: '',
        highlighted: false,
        features: [
          '12 تصميم سوشيال ميديا',
          'إدارة منصة واحدة',
          'كتابة محتوى البوستات',
          'ردود على التعليقات والرسائل',
          'تقرير شهري مبسط'
        ],
        active: true,
        order: 1
      },
      {
        id: 'pkg-growth',
        name: 'باقة النمو',
        subtitle: 'الأكثر اختيارًا للكافيهات والمطاعم',
        price: 3499,
        period: '/ شهر',
        badge: 'الأكثر طلبًا',
        highlighted: true,
        features: [
          '20 تصميم سوشيال ميديا',
          'إدارة منصتين',
          '4 ريلز قصيرة شهريًا',
          'محتوى وكتابة إعلانية',
          'إدارة Google Maps',
          'تقرير أداء شهري'
        ],
        active: true,
        order: 2
      },
      {
        id: 'pkg-dominate',
        name: 'باقة السيطرة',
        subtitle: 'لعلامة عايزة تتصدر مشهدها',
        price: 5999,
        period: '/ شهر',
        badge: '',
        highlighted: false,
        features: [
          '30 تصميم سوشيال ميديا',
          'إدارة 3 منصات',
          '8 ريلز قصيرة شهريًا',
          'جلسة تصوير شهرية',
          'إدارة حملات مدفوعة',
          'استراتيجية ومتابعة أسبوعية'
        ],
        active: true,
        order: 3
      }
    ],
    printServices: [
      {
        id: 'print-banner',
        title: 'طباعة بنر',
        category: 'بنرات',
        icon: 'print',
        short: 'بنرات دعائية بأي مقاس، طباعة واضحة من بعيد وتوصيل وتركيب داخل القاهرة.',
        description: 'بنرات عالية الدقة للمحلات والمعارض والحملات الإعلانية. نطبع على خام مناسب للاستخدام الداخلي أو الخارجي، ونثبّتها لك في الموقع.',
        price: 250,
        priceNote: 'يبدأ من',
        unit: '/ متر',
        duration: 'يوم عمل واحد',
        features: ['مقاسات حتى 3 × 6 متر', 'ألوان واضحة من بعيد', 'تركيب متاح داخل القاهرة'],
        badge: 'الأكثر طلبًا',
        image: '',
        active: true,
        featured: true,
        order: 1
      },
      {
        id: 'print-flex',
        title: 'طباعة فلكس',
        category: 'فلكس',
        icon: 'print',
        short: 'فلكس مقاوم للشمس والمطر للواجهات واللافتات الخارجية طويلة العمر.',
        description: 'خام فلكس مصمم للاستخدام الخارجي: لا بهت بسرعة، ويتحمل الحرارة والأمطار. مناسب للواجهات، أسطح المحلات، ولوحات المعارض.',
        price: 320,
        priceNote: 'يبدأ من',
        unit: '/ متر',
        duration: 'يومين',
        features: ['مقاوم للعوامل الجوية', 'ألوان ثابتة', 'مناسب للواجهات والمعارض'],
        badge: '',
        image: '',
        active: true,
        featured: true,
        order: 2
      },
      {
        id: 'print-vinyl',
        title: 'فينيل استيكر',
        category: 'استيكرات',
        icon: 'print',
        short: 'استيكرات فينيل مقطوعة حسب تصميمك للنوافذ والمنتجات والسيارات.',
        description: 'نطبع استيكرات فينيل بأي شكل ومقاس، ونقطعها بدقة حسب خطوط التصميم. لاصق قوي ويمكن إزالته دون ترك أثر.',
        price: 2,
        priceNote: 'يبدأ من',
        unit: '/ قطعة',
        duration: '2 – 3 أيام',
        features: ['قص دقيق حسب التصميم', 'ألوان مقاومة للبهتان', 'لصق بدون فقاعات'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 3
      },
      {
        id: 'print-cards',
        title: 'كروت شخصية',
        category: 'كروت',
        icon: 'card',
        short: 'كروت عمل بتشطيب احترافي ولمسة نهائية تليق بعلامتك.',
        description: 'كروت شخصية بورق 300 جرام، متاحة بلمع أو مات أو لمسة ناعمة. نساعدك في ضبط التصميم قبل الطباعة لو محتاج.',
        price: 120,
        priceNote: 'يبدأ من',
        unit: '/ 1000 كرت',
        duration: '3 – 5 أيام',
        features: ['ورق 300 جرام', 'لمع أو مات', 'مراجعة التصميم قبل الطباعة'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 4
      },
      {
        id: 'print-poster',
        title: 'بوسترات جدارية',
        category: 'بوسترات',
        icon: 'image',
        short: 'بوسترات A3 وA2 بألوان غنية للإعلانات الداخلية والعروض.',
        description: 'مناسبة للعروض، الإعلانات داخل المحل، ولوحات الفعاليات. طباعة واضحة وخيارات تشطيب متعددة.',
        price: 60,
        priceNote: 'يبدأ من',
        unit: '/ قطعة A3',
        duration: 'يومين',
        features: ['مقاسات A3 وA2', 'طباعة عالية الدقة', 'تشطيب مات أو لمع'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 5
      },
      {
        id: 'print-menu',
        title: 'منيو مطاعم وكافيهات',
        category: 'منيو',
        icon: 'menu',
        short: 'منيويات مرتبة وسهلة القراءة، بمقاسات وتشطيب يناسب مفهومك.',
        description: 'نصمم ونطبع منيو يعكس هوية المكان: ترتيب واضح للأسعار، خطوط مقروءة، وخام يتحمل الاستخدام اليومي.',
        price: 180,
        priceNote: 'يبدأ من',
        unit: '/ 100 نسخة',
        duration: '3 – 5 أيام',
        features: ['تصميم مرتب وسهل القراءة', 'خام مقاوم للاستخدام', 'أي مقاس تطلبه'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 6
      },
      {
        id: 'print-packaging',
        title: 'علب وتغليف مخصص',
        category: 'تغليف',
        icon: 'invoice',
        short: 'علب هدايا ومنتجات بشعارك، من الفكرة حتى العينة النهائية.',
        description: 'تغليف يعطي منتجك قيمة أكبر: علب كرتون، علب هدايا، وأشرطة لاصقة بشعار العلامة. نراجع المقاس معك قبل التنفيذ.',
        price: 900,
        priceNote: 'يبدأ من',
        unit: '/ 500 علبة',
        duration: '5 – 7 أيام',
        features: ['مقاسات حسب المنتج', 'طباعة الشعار والألوان', 'عينة قبل الكمية'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 7
      },
      {
        id: 'print-car',
        title: 'ملصقات سيارات',
        category: 'استيكرات',
        icon: 'print',
        short: 'لصق سيارات بكامل الجوانب أو لاصقات صغيرة بمقاسات محددة.',
        description: 'فينيل سيارات للإعلان المتنقل: نطبع التصميم ونلصقه باحتراف، مع إمكانية إزالته لاحقًا دون إتلاف الطلاء.',
        price: 1200,
        priceNote: 'يبدأ من',
        unit: '/ سيارة',
        duration: '3 – 4 أيام',
        features: ['لصق احترافي', 'مقاوم للغسيل', 'إزالة آمنة للطلاء'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 8
      },
      {
        id: 'print-gifts',
        title: 'هدايا مخصصة',
        category: 'هدايا',
        icon: 'spark',
        short: 'ماجات وأقلام ومفكرات بشعارك — هدايا عملية للعملاء والفريق.',
        description: 'هدايا بسيطة ومؤثرة تحمل اسم علامتك: ماجات، أقلام، ومفكرات. مناسبة للمناسبات والفعاليات وهدايا العملاء.',
        price: 45,
        priceNote: 'يبدأ من',
        unit: '/ قطعة',
        duration: '4 – 6 أيام',
        features: ['طباعة الشعار والاسم', 'كميات كبيرة بخصم', 'مناسب للهدايا والفعاليات'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 9
      },
      {
        id: 'print-calendar',
        title: 'تقويمات سنوية',
        category: 'هدايا',
        icon: 'invoice',
        short: 'تقويمات حائط ومكتب تحمل علامتك طوال السنة.',
        description: 'تقويمات سنوية بتصميم بسيط وواضح، تُوزّع على العملاء وتظل تذكّرهم بعلامك كل يوم.',
        price: 15,
        priceNote: 'يبدأ من',
        unit: '/ نسخة',
        duration: '5 – 7 أيام',
        features: ['تصميم حائط أو مكتب', 'صور وثوابت العلامة', 'كميات تبدأ من 100 نسخة'],
        badge: '',
        image: '',
        active: true,
        featured: false,
        order: 10
      }
    ],
    payments: [
      {
        id: 'pay-instapay',
        name: 'إنستاباي',
        type: 'instapay',
        value: 'neonmedia@instapay',
        link: '',
        instructions: 'افتح تطبيق إنستاباي وحوّل المبلغ على العنوان الموضح، ثم أرسل صورة التحويل على واتساب.',
        active: true
      },
      {
        id: 'pay-vodafone',
        name: 'فودافون كاش',
        type: 'wallet',
        value: '01017908893',
        link: '',
        instructions: 'حوّل على رقم المحفظة، ثم أرسل رقم عملية التحويل على واتساب لتأكيد الطلب.',
        active: true
      },
      {
        id: 'pay-bank',
        name: 'تحويل بنكي',
        type: 'bank',
        value: 'البنك الأهلي المصري — نِيون ميديا',
        link: '',
        instructions: 'اسم الحساب: نِيون ميديا · رقم الحساب: 000000000000000 · IBAN: EG000000000000000000000000',
        active: true
      },
      {
        id: 'pay-paypal',
        name: 'رابط دفع خارجي (PayPal)',
        type: 'paypal',
        value: '',
        link: '',
        instructions: 'إن احتجت رابط دفع خارجي، ضع الرابط من لوحة التحكم. لا تُطلب بيانات بطاقة داخل الموقع.',
        active: false
      },
      {
        id: 'pay-link',
        name: 'رابط دفع آمن',
        type: 'card',
        value: 'رابط دفع آمن — يُفتح خارج الموقع',
        link: '',
        instructions: 'أضف رابط الدفع الخاص بك من لوحة التحكم. لا تُطلب بيانات بطاقة داخل الموقع.',
        active: false
      }
    ],
    faqs: [
      {
        id: 'faq-1',
        question: 'كيف أبدأ العمل معكم؟',
        answer: 'اضغط على «اطلب الآن» في أي خدمة أو باقة، اختار الخدمة وطريقة الدفع، وسيتم فتح واتساب برسالة جاهزة بتفاصيل طلبك. نرد عليك خلال ساعات العمل ونحدد موعد بدء التنفيذ.',
        active: true
      },
      {
        id: 'faq-2',
        question: 'كم تستغرق مدة تنفيذ المشروع؟',
        answer: 'كل خدمة لها مدة تقريبية موضحة في تفاصيلها. التصاميم البسيطة تبدأ من 24–48 ساعة، والهوية الكاملة من 3–7 أيام، أما إدارة السوشيال فهي خدمة شهرية مستمرة.',
        active: true
      },
      {
        id: 'faq-3',
        question: 'هل الأسعار قابلة للتخصيص؟',
        answer: 'بالتأكيد. الأسعار المعروضة هي نقطة بداية، ونضع لك عرضًا مخصصًا حسب حجم المشروع وعدد التصاميم ومدة التعاون. تواصل معنا للحصول على عرض دقيق.',
        active: true
      },
      {
        id: 'faq-4',
        question: 'هل تعملون مع عملاء خارج القاهرة أو خارج مصر؟',
        answer: 'نعم، نعمل أونلاين مع كل المحافظات والدول العربية. التصوير والجلسات الميدانية تحتاج تنسيقًا مسبقًا حسب الموقع.',
        active: true
      },
      {
        id: 'faq-5',
        question: 'كيف يتم الدفع؟',
        answer: 'ندعم إنستاباي، فودافون كاش، التحويل البنكي، أو رابط دفع آمن. لا نطلب بيانات بطاقة داخل الموقع. عادة يتم دفع 50% مقدمًا و50% عند التسليم، أو حسب اتفاق المشروع.',
        active: true
      },
      {
        id: 'faq-6',
        question: 'هل أملك ملفات التصميم بعد التسليم؟',
        answer: 'نعم، تحصل على الملفات النهائية وجميع الملفات المصدرية المتفق عليها بعد اكتمال الدفع، مع حق استخدام كامل لعلامتك التجارية.',
        active: true
      }
    ],
    reviews: [],
    orders: [],
    messages: [],
    customers: [],
    receipts: [],
    taxFilings: [],
    journalEntries: [],
    materials: [
      { id: 'MAT-A4', name: 'ورق أبيض A4', category: 'خامات المطبعة', unit: 'رزمة/مخزون', price: 300, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-PHOTO-GLOSSY', name: 'ورق Photo Paper Glossy', category: 'خامات المطبعة', unit: 'مخزون', price: 300, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-STICKER', name: 'ورق استيكر', category: 'خامات المطبعة', unit: 'مخزون', price: 300, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-COUCHE', name: 'ورق كوشية عالي للشهادات', category: 'خامات المطبعة', unit: 'مخزون', price: 300, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-PVC', name: 'ورق PVC للكارنيهات', category: 'خامات المطبعة', unit: 'مخزون', price: 400, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-CARD-PLASTIC', name: 'بلاستيك الكارنيهات', category: 'خامات المطبعة', unit: 'مخزون', price: 400, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-SUBLIMATION', name: 'ورق السبليميشن', category: 'خامات المطبعة', unit: 'مخزون', price: 500, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-ROLLS', name: 'رول (بنر - فلكس - فينيل - ثري ثرو)', category: 'خامات المطبعة', unit: 'رول/مخزون', price: 10000, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-MUGS', name: 'مجات (سحري + ألوان + عادي أبيض)', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 500, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-CHAINS', name: 'سلاسل مختلفة', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 200, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-MEDALS', name: 'ميداليات', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 300, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-T-SHIRTS', name: 'تيشيرتات', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 500, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-WEDDING-PAPER', name: 'ورق 20 × 20 لكروت الفرح بالغلاف', category: 'أفراح وهدايا', unit: 'مخزون', price: 500, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-SHIELDS', name: 'دروع قطيفة نحاس', category: 'دروع وتكريم', unit: 'مخزون', price: 1000, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-HANDKERCHIEF', name: 'منديل + بصمة', category: 'أفراح وهدايا', unit: 'مخزون', price: 1000, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-PORTRAIT-WOOD', name: 'خشب بورتريه لجميع المقاسات', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 1000, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-FRAMES', name: 'براويز عادية', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 500, supplier: '', notes: 'سعر تأسيسي من قائمة الخامات', active: true, createdAt: '2026-01-01T00:00:00.000Z' },
      { id: 'MAT-ACRYLIC', name: 'أكريليك بمختلف الأشكال والمقاسات', category: 'هدايا ومطبوعات', unit: 'مخزون', price: 0, supplier: '', notes: 'السعر غير موضح في الملف — يحتاج تأكيد', active: true, createdAt: '2026-01-01T00:00:00.000Z' }
    ],
    manualServices: [],
    banners: [],
    popups: [],
    campaignStats: {},
    notifications: [
      {
        id: 'notif-welcome',
        title: 'أهلًا بك في نِيون ميديا 👋',
        message: 'استكشف خدماتنا وباقاتنا، واطلب خدمتك مباشرة عبر واتساب. فريقنا جاهز لمساعدتك.',
        type: 'info',
        link: '#services',
        active: true,
        pinned: true,
        startAt: '',
        endAt: '',
        createdAt: '2026-01-01T00:00:00.000Z'
      }
    ],
    templates: [
      {
        id: 'tpl-welcome',
        title: 'ترحيب بعميل جديد',
        text: 'أهلًا {name} 👋\nمعك {brand}. سعدنا بتواصلك معنا. كيف يمكننا مساعدتك في مشروعك؟',
        active: true
      },
      {
        id: 'tpl-followup',
        title: 'متابعة بعد الطلب',
        text: 'أهلًا {name} 👋\nحبيت أطمن على تجربتك مع {brand}. لو فيه أي ملاحظة أو طلب جديد، أنا موجود.',
        active: true
      },
      {
        id: 'tpl-offer',
        title: 'عرض أو مناسبة',
        text: 'أهلًا {name} 👋\nعندنا عرض خاص في {brand} لفترة محدودة. تحب أبعثلك التفاصيل؟',
        active: true
      }
    ]
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function isPlainObject(value) {
    return value && typeof value === 'object' && !Array.isArray(value);
  }

  function deepMerge(base, patch) {
    if (!isPlainObject(patch)) return base;
    Object.keys(patch).forEach(function (key) {
      var value = patch[key];
      if (Array.isArray(value)) {
        base[key] = clone(value);
      } else if (isPlainObject(value)) {
        base[key] = deepMerge(isPlainObject(base[key]) ? base[key] : {}, value);
      } else if (value !== undefined) {
        base[key] = value;
      }
    });
    return base;
  }

  function ensureCampaigns(target) {
    if (!target || typeof target !== 'object') return target;
    if (!Array.isArray(target.banners)) target.banners = [];
    if (!Array.isArray(target.popups)) target.popups = [];
    if (!target.campaignStats || typeof target.campaignStats !== 'object' || Array.isArray(target.campaignStats)) {
      target.campaignStats = {};
    }
    if (target.campaignsMigrated) return target;

    var s = target.settings || {};
    var hasBanner = target.banners.some(function (item) { return item && item.id === 'bnr-legacy'; });
    if (!hasBanner) {
      target.banners.push({
        id: 'bnr-legacy',
        title: s.promoTitle || 'عرض خاص',
        kicker: s.promoKicker || '',
        text: s.promoText || '',
        code: s.promoCode || '',
        cta: s.promoCta || '',
        link: s.promoLink || '',
        image: s.promoImage || '',
        startAt: s.promoStart || '',
        endAt: s.promoEnd || '',
        priority: 0,
        pages: 'all',
        devices: 'all',
        dismissible: s.promoDismissible !== false,
        active: s.promoEnabled === true,
        createdAt: '2026-01-01T00:00:00.000Z'
      });
    }

    var hasPopup = target.popups.some(function (item) { return item && item.id === 'pop-legacy'; });
    if (!hasPopup) {
      target.popups.push({
        id: 'pop-legacy',
        title: s.welcomePopupTitle || 'أهلًا بك',
        text: s.welcomePopupText || '',
        cta: s.welcomePopupCta || '',
        link: s.welcomePopupLink || '',
        image: s.welcomePopupImage || '',
        trigger: 'delay',
        delay: Number(s.welcomePopupDelay) || 0,
        scrollDepth: 50,
        frequency: s.welcomePopupFrequency || 'once',
        pages: 'all',
        devices: 'all',
        active: s.welcomePopupEnabled === true,
        createdAt: '2026-01-01T00:00:00.000Z'
      });
    }

    target.campaignsMigrated = true;
    return target;
  }

  function mergeCampaignStats(target, source) {
    if (!target || !source || typeof source !== 'object') return target;
    if (!target.campaignStats || typeof target.campaignStats !== 'object' || Array.isArray(target.campaignStats)) {
      target.campaignStats = {};
    }
    Object.keys(source).forEach(function (id) {
      var local = source[id];
      if (!local || typeof local !== 'object') return;
      var remote = target.campaignStats[id] || {};
      var merged = {
        impressions: Math.max(Number(remote.impressions) || 0, Number(local.impressions) || 0),
        clicks: Math.max(Number(remote.clicks) || 0, Number(local.clicks) || 0),
        dismissals: Math.max(Number(remote.dismissals) || 0, Number(local.dismissals) || 0)
      };
      var remoteAt = remote.lastAt ? new Date(remote.lastAt).getTime() : 0;
      var localAt = local.lastAt ? new Date(local.lastAt).getTime() : 0;
      if (remoteAt || localAt) merged.lastAt = new Date(Math.max(remoteAt, localAt)).toISOString();
      target.campaignStats[id] = merged;
    });
    return target;
  }

  /* ------------------------------------------------------------------------
     ترحيل الهوية — يصلح البيانات القديمة المحفوظة في المتصفح أو السحابة
     دون مسح أي شيء. الهدف: إزالة أي أثر للاسم/البيانات القديمة نهائيًا.
     ------------------------------------------------------------------------ */
  var IDENTITY = {
    ownerName: 'م. هشام السيد',
    siteName: 'هشام السيد',
    phone: '+201017908893',
    phoneDisplay: '01017908893',
    whatsapp: '201017908893',
    email: 'pro.heshamelsayed@gmail.com',
    address: 'مصر - الدقهلية',
    mapUrl: 'https://maps.google.com/?q=%D8%A7%D9%84%D8%AF%D9%82%D9%87%D9%84%D9%8A%D8%A9%2C+%D9%85%D8%B5%D8%B1',
    ownerPhoto: 'assets/img/owner-hesham.jpg',
    socials: {
      instagram: 'https://www.instagram.com/pro.heshamelsayed/',
      tiktok: 'https://www.tiktok.com/@pro.hesham?lang=ar',
      facebook: 'https://www.facebook.com/Eng.HeshamElsayed/',
      behance: 'https://www.behance.net/HE-Aldesigner'
    }
  };

  // أسماء قديمة تُصحَّح تلقائيًا عند التحميل — مبنية من رموز حتى لا تظهر كنص صريح.
  function charsOf(codes) { return String.fromCharCode.apply(null, codes); }
  var LEGACY_NAMES = [
    charsOf([0x0623, 0x062D, 0x0645, 0x062F, 0x0020, 0x0646, 0x0648, 0x0627, 0x0631]),
    charsOf([0x0627, 0x062D, 0x0645, 0x062F, 0x0020, 0x0646, 0x0648, 0x0627, 0x0631]),
    charsOf([0x0645, 0x062D, 0x0645, 0x062F, 0x0020, 0x0623, 0x0646, 0x0648, 0x0631]),
    charsOf([0x0645, 0x062D, 0x0645, 0x062F, 0x0020, 0x0627, 0x0646, 0x0648, 0x0631]),
    charsOf([0x61, 0x68, 0x6D, 0x65, 0x64, 0x20, 0x6E, 0x61, 0x77, 0x61, 0x72]),
    charsOf([0x6D, 0x6F, 0x68, 0x61, 0x6D, 0x65, 0x64, 0x20, 0x61, 0x6E, 0x77, 0x61, 0x72]),
    charsOf([0x6D, 0x6F, 0x68, 0x61, 0x6D, 0x6D, 0x65, 0x64, 0x20, 0x61, 0x6E, 0x77, 0x61, 0x72])
  ].map(function (name) { return name.toLowerCase(); });

  var LEGACY_WORK_CLIENT = charsOf([0x0623, 0x062D, 0x0645, 0x062F, 0x0020, 0x0026, 0x0020, 0x0633, 0x0627, 0x0631, 0x0629]);
  var LEGACY_TESTIMONIAL_NAME = charsOf([0x0623, 0x062D, 0x0645, 0x062F, 0x0020, 0x062C, 0x0645, 0x0627, 0x0644]);

  function hasLegacyName(value) {
    var text = String(value == null ? '' : value).toLowerCase().replace(/\s+/g, ' ').trim();
    var compact = text.replace(/\s+/g, '');
    return LEGACY_NAMES.some(function (name) {
      return text.indexOf(name) !== -1 || compact.indexOf(name.replace(/\s+/g, '')) !== -1;
    });
  }

  var LEGACY_PHONES = [
    ['2', '0', '1', '0', '0', '0', '0', '0', '0', '0', '0', '0'].join(''),
    ['1', '0', '0', '0', '0', '0', '0', '0', '0', '0'].join('')
  ];

  function isLegacyPhone(digits) {
    return !digits || LEGACY_PHONES.indexOf(String(digits)) !== -1;
  }

  function sameDigits(value) {
    return String(value == null ? '' : value).replace(/\D/g, '').replace(/^0+/, '');
  }

  function migrateIdentity(target) {
    if (!target || typeof target !== 'object') return false;
    var settings = target.settings;
    if (!settings || typeof settings !== 'object') return false;
    var changed = false;

    function set(key, value) {
      if (settings[key] !== value) { settings[key] = value; changed = true; }
    }

    if (!settings.ownerName || hasLegacyName(settings.ownerName)) set('ownerName', IDENTITY.ownerName);
    if (!settings.siteName || hasLegacyName(settings.siteName) || String(settings.siteName).trim() === 'نِيون ميديا') {
      set('siteName', IDENTITY.siteName);
    }

    var phoneDigits = sameDigits(settings.phone);
    if (isLegacyPhone(phoneDigits)) set('phone', IDENTITY.phone);

    var displayDigits = sameDigits(settings.phoneDisplay);
    if (isLegacyPhone(displayDigits)) set('phoneDisplay', IDENTITY.phoneDisplay);

    var waDigits = sameDigits(settings.whatsapp);
    if (isLegacyPhone(waDigits)) set('whatsapp', IDENTITY.whatsapp);

    if (!settings.email || /neonmedia\.example/i.test(String(settings.email))) set('email', IDENTITY.email);
    if (!settings.address || /^القاهرة(،|\s|$)/.test(String(settings.address))) set('address', IDENTITY.address);
    if (!settings.mapUrl || /q=Cairo/i.test(String(settings.mapUrl))) set('mapUrl', IDENTITY.mapUrl);
    if (!settings.ownerPhoto || /profile\.svg$/i.test(String(settings.ownerPhoto))) set('ownerPhoto', IDENTITY.ownerPhoto);

    if (!settings.socials || typeof settings.socials !== 'object') settings.socials = {};
    Object.keys(IDENTITY.socials).forEach(function (key) {
      var current = settings.socials[key];
      if (!current || /^https?:\/\/(www\.)?(instagram|facebook|tiktok|snapchat)\.com\/?$/i.test(String(current))) {
        if (current !== IDENTITY.socials[key]) { settings.socials[key] = IDENTITY.socials[key]; changed = true; }
      }
    });

    if (Array.isArray(target.payments)) {
      target.payments.forEach(function (payment) {
        if (payment && payment.id === 'pay-vodafone') {
          var digits = sameDigits(payment.value);
          if (isLegacyPhone(digits)) {
            payment.value = IDENTITY.phoneDisplay;
            changed = true;
          }
        }
      });
    }

    if (Array.isArray(target.works)) {
      target.works.forEach(function (work) {
        if (!work) return;
        if (work.client === LEGACY_WORK_CLIENT) { work.client = 'سارة & كريم'; changed = true; }
        if (hasLegacyName(work.client)) { work.client = 'سارة & كريم'; changed = true; }
      });
    }
    if (Array.isArray(target.testimonials)) {
      target.testimonials.forEach(function (item) {
        if (!item) return;
        if (item.name === LEGACY_TESTIMONIAL_NAME || hasLegacyName(item.name)) { item.name = 'كريم جمال'; changed = true; }
      });
    }

    // إزالة تكرار العملاء: نفس رقم الهاتف = عميل واحد فقط مهما كان الاسم/الصيغة
    if (Array.isArray(target.customers) && target.customers.length > 1) {
      var byPhone = {};
      var unique = [];
      target.customers.forEach(function (customer) {
        if (!customer || typeof customer !== 'object') { return; }
        var key = normalizePhone(customer.phone);
        if (!key) { unique.push(customer); return; }
        var prev = byPhone[key];
        if (prev) {
          var newer = String(customer.updatedAt || customer.createdAt || '') > String(prev.updatedAt || prev.createdAt || '') ? customer : prev;
          var older = newer === customer ? prev : customer;
          // جمع النقاط والمقاييس من الأحدث والأقدم
          newer.points = Number(newer.points || 0) + Number(older.points || 0);
          newer.totalPointsEarned = Number(newer.totalPointsEarned || 0) + Number(older.totalPointsEarned || 0);
          newer.totalPointsRedeemed = Number(newer.totalPointsRedeemed || 0) + Number(older.totalPointsRedeemed || 0);
          // الاحتفاظ بأفضل بيانات التواصل
          if (!newer.email && older.email) newer.email = older.email;
          if (!newer.name && older.name) newer.name = older.name;
          if (!newer.phone && older.phone) newer.phone = older.phone;
          if (older.consent) newer.consent = true;
          if (older.active !== false) newer.active = true;
          // ضم الوسوم والملاحظات
          var tags = {};
          [newer, older].forEach(function (c) {
            (Array.isArray(c.tags) ? c.tags : []).forEach(function (t) { tags[String(t).toLowerCase()] = t; });
          });
          newer.tags = Object.keys(tags).slice(0, 12).map(function (k) { return tags[k]; });
          if (older.notes && String(newer.notes || '').indexOf(String(older.notes).trim()) === -1) {
            newer.notes = String(newer.notes || '').trim()
              ? String(newer.notes).trim() + '\n' + String(older.notes).trim()
              : String(older.notes).trim();
          }
          newer.updatedAt = newer.updatedAt || older.updatedAt || older.createdAt;
        } else {
          byPhone[key] = customer;
        }
      });
      Object.keys(byPhone).forEach(function (key) { unique.push(byPhone[key]); });
      if (unique.length !== target.customers.length) { target.customers = unique; changed = true; }
    }

    return changed;
  }

  function ensureCountries(target) {
    if (!target || typeof target !== 'object') return target;
    var s = target.settings || (target.settings = {});
    var list = Array.isArray(s.countries) ? s.countries.filter(function (c) {
      return c && typeof c === 'object' && String(c.code || '').trim();
    }).map(function (c) {
      var rate = Number(c.rate);
      return {
        code: String(c.code).trim().toUpperCase().slice(0, 3),
        nameAr: String(c.nameAr || c.code),
        nameEn: String(c.nameEn || c.code),
        currency: String(c.currency || c.code).trim().toUpperCase().slice(0, 6),
        symbol: String(c.symbol || c.currency || c.code),
        rate: isFinite(rate) && rate > 0 ? rate : 1,
        enabled: c.enabled !== false,
        primary: !!c.primary
      };
    }) : [];
    if (!list.length) list = clone(DEFAULTS.settings.countries);
    if (!list.some(function (c) { return c.enabled; })) {
      var first = list[0];
      if (first) first.enabled = true;
    }
    var primary = list.filter(function (c) { return c.enabled && c.primary; })[0];
    if (!primary) {
      primary = list.filter(function (c) { return c.enabled; })[0];
      if (primary) primary.primary = true;
    }
    list.forEach(function (c) { if (c !== primary) c.primary = false; });
    s.countries = list;
    return target;
  }

  var PAYMENT_COPY = 'الدفع الإلكتروني متاح (إنستاباي، فودافون كاش، تحويل بنكي أو رابط دفع آمن)، لا نطلب بيانات بطاقة داخل الموقع';

  function migratePaymentCopy(target) {
    if (!target || typeof target !== 'object') return target;
    var s = target.settings || (target.settings = {});
    if (!s.paymentNote || /PayPal|الدفع الإلكتروني متاح عبر/.test(s.paymentNote)) s.paymentNote = PAYMENT_COPY;
    if (Array.isArray(target.faqs)) {
      target.faqs.forEach(function (faq) {
        if (faq && /PayPal/.test(String(faq.answer || ''))) {
          faq.answer = 'ندعم إنستاباي، فودافون كاش، التحويل البنكي، أو رابط دفع آمن. لا نطلب بيانات بطاقة داخل الموقع. عادة يتم دفع 50% مقدمًا و50% عند التسليم، أو حسب اتفاق المشروع.';
        }
      });
    }
    if (Array.isArray(target.payments)) {
      target.payments.forEach(function (p) {
        if (p && p.id === 'pay-paypal') p.active = false;
        if (p && p.id === 'pay-link' && /فيزا|ماستركارد/.test(String(p.value || ''))) p.value = 'رابط دفع آمن — يُفتح خارج الموقع';
      });
    }
    return target;
  }

  function ensureMaterials(target) {
    if (!target || typeof target !== 'object') return target;
    if (!Array.isArray(target.materials)) target.materials = [];
    var existing = {};
    target.materials.forEach(function (item) {
      if (item && item.id) existing[item.id] = true;
    });
    // أضف قائمة خامات المطبعة مرة واحدة دون حذف أي خامات أضافها المستخدم.
    (DEFAULTS.materials || []).forEach(function (item) {
      if (item && item.id && !existing[item.id]) target.materials.push(clone(item));
    });
    return target;
  }

  function mergeWithDefaults(incoming) {
    if (incoming && typeof incoming === 'object') migrateIdentity(incoming);
    var merged = deepMerge(clone(DEFAULTS), incoming && typeof incoming === 'object' ? incoming : {});
    return ensureMaterials(ensureCountries(migratePaymentCopy(ensureCampaigns(merged))));
  }

  function loadLocal() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw && window.NEON_SEED_DATA && typeof window.NEON_SEED_DATA === 'object') {
        // بيانات أولية مدمجة مع الموقع (نسخة معتمدة) — تُستخدم فقط عند عدم وجود بيانات محفوظة
        raw = JSON.stringify(window.NEON_SEED_DATA);
      }
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      // إصلاح فوري للبيانات المحفوظة القديمة (بدون مسحها) قبل أول رسم للصفحة
      if (migrateIdentity(parsed) && raw !== JSON.stringify(parsed)) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed)); } catch (error) { /* تجاهل ممتلئ */ }
      }
      return parsed;
    } catch (error) {
      console.warn('[NeonStore] تعذر قراءة البيانات المحلية', error);
      return null;
    }
  }

  function persistLocal(showErrors) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('[NeonStore] مساحة التخزين ممتلئة', error);
      if (showErrors !== false && window.NeonUI && window.NeonUI.toast) {
        window.NeonUI.toast('مساحة التخزين ممتلئة. استخدم روابط صور بدل رفع صور كثيرة، أو فعّل Firebase Storage.', 'error', 7000);
      }
      return false;
    }
  }

  function uid(prefix) {
    var random = Math.random().toString(36).slice(2, 8);
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + random;
  }

  function nowISO() {
    return new Date().toISOString();
  }

  function hashPassword(password) {
    var str = 'neon::media::' + String(password || '');
    var h1 = 0xdeadbeef;
    var h2 = 0x41c6ce57;
    for (var i = 0; i < str.length; i++) {
      var ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16) + (h1 >>> 0).toString(16);
  }

  function dataSize() {
    try {
      return new Blob([JSON.stringify(data)]).size;
    } catch (error) {
      return JSON.stringify(data).length;
    }
  }

  function sizeLabel(bytes) {
    if (bytes < 1024) return bytes + ' بايت';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' كيلوبايت';
    return (bytes / (1024 * 1024)).toFixed(2) + ' ميجابايت';
  }

  function stripHtml(html) {
    var temp = document.createElement('div');
    temp.innerHTML = html;
    return (temp.textContent || temp.innerText || '').trim();
  }

  function activeItems(collection) {
    return (data[collection] || []).filter(function (item) {
      return item.active !== false;
    });
  }

  /* ------------------------------------------------------------------------
     State + boot
     ------------------------------------------------------------------------ */
  var storedLocal = loadLocal();
  var data = mergeWithDefaults(storedLocal);
  if (!storedLocal || !storedLocal.campaignsMigrated) {
    persistLocal(false);
  }
  backfillCustomers();
  var listeners = new Set();
  var readyResolve;
  var ready = new Promise(function (resolve) { readyResolve = resolve; });
  var booted = false;
  var lastLocalSave = 0;
  var cloudEnabled = false;
  var cloudStatus = 'local';
  var cloudConnectedOnce = false;

  function notify(source) {
    listeners.forEach(function (listener) {
      try {
        listener(data, source || 'local');
      } catch (error) {
        console.error('[NeonStore] listener error', error);
      }
    });
    window.dispatchEvent(new CustomEvent('neon:datachange', {
      detail: { data: data, source: source || 'local' }
    }));
  }

  // مستند الموقع العام للزوار لا يحتوي بيانات العملاء أو الطلبات (خصوصية).
  var CLOUD_EXCLUDED = ['orders', 'messages', 'customers', 'receipts'];
  // مفاتيح أمان لا يجوز أن تصل إلى السحابة العامة أبدًا — تبقى على هذا الجهاز فقط
  var CLOUD_SETTING_SECRETS = ['adminPasswordHash', 'adminTotpEnabled', 'adminTotpSecret', 'pushTopic'];

  // التقييمات المنشورة فقط تصل إلى مستند الموقع العام، وبدون هاتف/بريد/رقم طلب.
  var PUBLIC_REVIEW_FIELDS = [
    'id', 'name', 'serviceId', 'serviceTitle', 'rating', 'title', 'comment',
    'quality', 'speed', 'communication', 'recommend', 'featured', 'avatar', 'city',
    'adminReply', 'adminReplyAt', 'approvedAt', 'createdAt'
  ];

  function publicReview(item) {
    if (!isApprovedReview(item)) return null;
    var copy = { status: 'معتمد', active: true };
    PUBLIC_REVIEW_FIELDS.forEach(function (key) {
      if (item[key] !== undefined) copy[key] = item[key];
    });
    return copy;
  }

  function cloudPayload(source) {
    var payload = {};
    Object.keys(source || {}).forEach(function (key) {
      if (CLOUD_EXCLUDED.indexOf(key) === -1) payload[key] = source[key];
    });
    if (Array.isArray(source && source.reviews)) {
      payload.reviews = source.reviews.map(publicReview).filter(Boolean);
    }
    if (payload.settings && typeof payload.settings === 'object') {
      var filtered = {};
      Object.keys(payload.settings).forEach(function (key) {
        if (CLOUD_SETTING_SECRETS.indexOf(key) === -1) filtered[key] = payload.settings[key];
      });
      payload.settings = filtered;
    }
    return payload;
  }

  function getCloudData() {
    return cloudPayload(data);
  }

  // عند تحميل محتوى السحابة، لا نمسح الطلبات/الرسائل/العملاء المحفوظين على هذا الجهاز.
  function preserveLocalPrivate(target) {
    CLOUD_EXCLUDED.forEach(function (key) {
      if (Array.isArray(data[key]) && data[key].length) target[key] = data[key];
    });
    return target;
  }

  // مفاتيح الأمان (Authenticator) لا تأتي من السحابة ولا تُمسح عند تحديثها — المحلية تفوز دومًا
  function preserveLocalSecrets(target) {
    if (!target || !target.settings || !data.settings) return target;
    CLOUD_SETTING_SECRETS.forEach(function (key) {
      if (data.settings[key] !== undefined) target.settings[key] = data.settings[key];
    });
    return target;
  }

  function persist(options) {
    options = options || {};
    var ok = persistLocal(options.showErrors);
    data.updatedAt = nowISO();
    if (!ok) {
      data.updatedAt = null;
      return false;
    }
    if (options.showErrors !== false) lastLocalSave = Date.now();
    if (cloudEnabled && options.cloud !== false && window.NeonCloud && window.NeonCloud.save) {
      window.NeonCloud.save(cloudPayload(data)).catch(function (error) {
        var code = error && error.code;
        setCloudStatus(
          code === 'AUTH_REQUIRED' ? 'auth-required'
            : code === 'DOC_TOO_LARGE' ? 'too-large'
            : code === 'permission-denied' ? 'forbidden'
            : 'error'
        );
      });
    }
    notify(options.source || 'local');
    return true;
  }

  function setCloudStatus(status) {
    cloudStatus = status;
    window.dispatchEvent(new CustomEvent('neon:cloudstatus', { detail: { status: status } }));
  }

  function boot() {
    if (booted) return;
    booted = true;
    setCloudStatus('local');

    if (!window.NeonCloud || !window.NeonCloud.isConfigured || !window.NeonCloud.isConfigured()) {
      readyResolve(data);
      return;
    }

    cloudEnabled = true;
    setCloudStatus('syncing');
    var timeout = new Promise(function (resolve) { setTimeout(resolve, 4500); });

    Promise.race([
      window.NeonCloud.init()
        .then(function () {
          return window.NeonCloud.load();
        })
        .then(function (remote) {
          if (remote && typeof remote === 'object') {
            var localStats = data.campaignStats;
            var incoming = mergeWithDefaults(remote);
            preserveLocalPrivate(incoming);
            preserveLocalSecrets(incoming);
            mergeCampaignStats(incoming, localStats);
            if (JSON.stringify(incoming) !== JSON.stringify(data)) {
              data = incoming;
              persistLocal(false);
              notify('cloud-load');
            }
          }
          if (window.NeonCloud.subscribe) {
            window.NeonCloud.subscribe(function (remoteData) {
              if (!remoteData || typeof remoteData !== 'object') return;
              if (Date.now() - lastLocalSave < 2500) return;
              var localStats = data.campaignStats;
              var incoming = mergeWithDefaults(remoteData);
              preserveLocalPrivate(incoming);
              preserveLocalSecrets(incoming);
              mergeCampaignStats(incoming, localStats);
              if (JSON.stringify(incoming) === JSON.stringify(data)) return;
              data = incoming;
              persistLocal(false);
              notify('cloud');
            });
          }
          cloudConnectedOnce = true;
          setCloudStatus('connected');
          return data;
        })
        .catch(function (error) {
          console.warn('[NeonStore] تعذر الاتصال بالسحابة، سنعمل محليًا.', error);
          // لا تعرض إنذارًا مضللًا إذا كان الاتصال نجح ثم حدث انقطاع لحظي.
          setCloudStatus(cloudConnectedOnce ? 'connected' : 'error');
          return data;
        }),
      timeout
    ]).then(function () {
      readyResolve(data);
    });
  }

  setTimeout(boot, 0);


  /* ------------------------------------------------------------------------
     Tax filings (الإقرارات الضريبية)
     ---------------------------------------------------------------------- */
  function taxPeriodKey(date, freq){
    var d = date instanceof Date ? date : new Date(date || Date.now());
    if (isNaN(d.getTime())) d = new Date();
    var y = d.getFullYear();
    var m = d.getMonth();
    freq = freq || (data.settings && data.settings.taxFilingFrequency) || 'monthly';
    if (freq === 'yearly') return String(y);
    if (freq === 'halfyear') return y + '-H' + (m < 6 ? '1' : '2');
    if (freq === 'quarterly') return y + '-Q' + (Math.floor(m/3)+1);
    return y + '-' + String(m+1).padStart(2,'0');
  }
  function taxPeriodLabel(key, freq){
    freq = freq || (data.settings && data.settings.taxFilingFrequency) || 'monthly';
    if (!key) return '—';
    if (freq === 'yearly' || /^d{4}$/.test(key)) return 'سنة ' + key;
    var hm = key.match(/^(d{4})-H([12])$/); if (hm) return (hm[2]==='1'?'نصف أول ':'نصف ثاني ') + hm[1];
    var qm = key.match(/^(d{4})-Q([1-4])$/); if (qm) return 'ربع ' + qm[2] + ' / ' + qm[1];
    var mm = key.match(/^(d{4})-(d{2})$/); if (mm) return mm[2] + '/' + mm[1];
    return key;
  }
  function getTaxFilings(){ return Array.isArray(data.taxFilings) ? data.taxFilings.slice().sort(function(a,b){ return String(b.periodKey||'').localeCompare(String(a.periodKey||'')); }) : []; }
  function upsertTaxFiling(entry){
    if (!Array.isArray(data.taxFilings)) data.taxFilings = [];
    var e = deepMerge({ id:'TAX-'+Date.now().toString(36).toUpperCase(), createdAt: nowISO(), status:'مسودة', notes:'', periodKey:'', periodLabel:'', from:'', to:'', frequency:(data.settings&&data.settings.taxFilingFrequency)||'monthly', totalSales:0, vatAmount:0, ordersCount:0, receiptRef:'', filedAt:'' }, entry||{});
    var idx = data.taxFilings.findIndex(function(x){ return x && (x.id===e.id || (e.periodKey && x.periodKey===e.periodKey && e.periodKey)); });
    if (idx >= 0){ e.id = data.taxFilings[idx].id; e.createdAt = data.taxFilings[idx].createdAt || e.createdAt; data.taxFilings[idx] = deepMerge(data.taxFilings[idx], e); e = data.taxFilings[idx]; }
    else data.taxFilings.unshift(e);
    if (e.status === 'مقدم') { data.settings = data.settings || {}; data.settings.taxLastFiledAt = e.filedAt || nowISO(); if(!e.filedAt) e.filedAt = data.settings.taxLastFiledAt; }
    persist(); return e;
  }
  function markTaxFilingFiled(id, meta){
    if(!Array.isArray(data.taxFilings)) return null;
    var idx=data.taxFilings.findIndex(function(x){return x && x.id===id;}); if(idx<0) return null;
    var patch = deepMerge({status:'مقدم', filedAt: nowISO()}, meta||{});
    return upsertTaxFiling(deepMerge(data.taxFilings[idx], patch));
  }
  function createTaxFilingFromRange(range){
    var from = range && range.from ? new Date(range.from) : null;
    var to = range && range.to ? new Date(range.to) : null;
    if (to) to.setHours(23,59,59,999);
    var stats = computeTaxPeriod({from:from, to:to});
    var freq = (range && range.frequency) || (data.settings && data.settings.taxFilingFrequency) || 'monthly';
    var key = (range && range.periodKey) || ((from?from.toISOString().slice(0,10):'')+'_'+(to?to.toISOString().slice(0,10):''));
    var label = (range && range.periodLabel) || ((from?from.toLocaleDateString('ar-EG'):'—') + ' إلى ' + (to?to.toLocaleDateString('ar-EG'):'—'));
    return upsertTaxFiling({
      periodKey: key, periodLabel: label, frequency: freq,
      from: from?from.toISOString().slice(0,10):'', to: to?to.toISOString().slice(0,10):'',
      totalSales: stats.totalSales, vatAmount: stats.vatAmount, ordersCount: stats.ordersCount,
      status: 'مسودة', notes: (range&&range.notes)||''
    });
  }
  function computeTaxPeriod(range){
    var from = range && range.from ? new Date(range.from) : null;
    var to = range && range.to ? new Date(range.to) : null;
    if (to) to.setHours(23,59,59,999);
    var orders = (data.orders||[]).filter(function(o){
      if (!o) return false;
      var st = String(o.status||'');
      if (/ملغي|cancell/i.test(st)) return false;
      var d = new Date(o.createdAt||o.date||0);
      if (isNaN(d.getTime())) return false;
      if (from && d < from) return false;
      if (to && d > to) return false;
      return true;
    });
    var totalSales = orders.reduce(function(s,o){ return s + (Number(o.total||o.amount||0)||0); },0);
    var vatAmount = orders.reduce(function(s,o){ return s + (Number(o.vatAmount||0)||0); },0);
    return { ordersCount: orders.length, totalSales: roundMoney(totalSales), vatAmount: roundMoney(vatAmount), orders: orders };
  }
  function autoFileTaxForOrder(order){
    var s = data.settings||{};
    if (s.taxFilingAutoRemind === false) return null;
    var freq = s.taxFilingFrequency || 'monthly';
    var d = new Date((order && (order.createdAt||order.date)) || Date.now());
    var key = taxPeriodKey(d, freq);
    if (!Array.isArray(data.taxFilings)) data.taxFilings = [];
    var exists = data.taxFilings.find(function(x){ return x && x.periodKey === key; });
    var y=d.getFullYear(), m=d.getMonth();
    var from, to;
    if (freq==='yearly'){ from=new Date(y,0,1); to=new Date(y,11,31); }
    else if (freq==='halfyear'){ var h=m<6?0:1; from=new Date(y,h*6,1); to=new Date(y,h*6+6,0); }
    else if (freq==='quarterly'){ var q=Math.floor(m/3); from=new Date(y,q*3,1); to=new Date(y,q*3+3,0); }
    else { from=new Date(y,m,1); to=new Date(y,m+1,0); }
    var stats = computeTaxPeriod({from:from, to:to});
    var entry = { periodKey:key, periodLabel:taxPeriodLabel(key,freq), frequency:freq,
      from:from.toISOString().slice(0,10), to:to.toISOString().slice(0,10),
      totalSales:stats.totalSales, vatAmount:stats.vatAmount, ordersCount:stats.ordersCount,
      status: exists ? (exists.status||'مسودة') : 'مسودة', updatedAt: nowISO() };
    if (exists){ deepMerge(exists, entry); persistLocal(true); return exists; }
    entry.id='TAX-'+key.replace(/[^0-9A-Z]/gi,''); entry.createdAt=nowISO();
    data.taxFilings.unshift(entry); persistLocal(true); return entry;
  }

  /* Manual services */
  function getManualServices(){ return Array.isArray(data.manualServices)? data.manualServices:[]; }
  function addManualService(item){
    if(!Array.isArray(data.manualServices)) data.manualServices=[];
    var e = deepMerge({ id:'MS-'+Date.now().toString(36).toUpperCase(), createdAt:nowISO(), active:true, title:'', category:'خدمة يدوية', price:0, unit:'', description:'', notes:'', customerName:'', customerPhone:'' }, item||{});
    e.price = roundMoney(Number(e.price)||0);
    data.manualServices.unshift(e); persist(); return e;
  }
  function updateManualService(id, patch){
    if(!Array.isArray(data.manualServices)) return null;
    var idx=data.manualServices.findIndex(function(x){return x&&x.id===id;}); if(idx<0) return null;
    data.manualServices[idx]=deepMerge(data.manualServices[idx], patch||{});
    data.manualServices[idx].price=roundMoney(Number(data.manualServices[idx].price)||0);
    data.manualServices[idx].updatedAt=nowISO(); persist(); return data.manualServices[idx];
  }
  function deleteManualService(id){
    if(!Array.isArray(data.manualServices)) return false;
    var before=data.manualServices.length; data.manualServices=data.manualServices.filter(function(x){return x&&x.id!==id;});
    if (data.manualServices.length!==before){ persist(); return true; } return false;
  }

  /* Materials + Journal + Profit */
  function getMaterials(){ return Array.isArray(data.materials)? data.materials:[]; }
  function addMaterial(item){
    if(!Array.isArray(data.materials)) data.materials=[];
    var e = deepMerge({ id:'MAT-'+Date.now().toString(36).toUpperCase(), createdAt:nowISO(), active:true, name:'', unit:'', price:0, supplier:'', notes:'', lastPrice:0, priceHistory:[] }, item||{});
    e.price = roundMoney(Number(e.price)||0); data.materials.unshift(e); persist(); return e;
  }
  function updateMaterial(id, patch){
    if(!Array.isArray(data.materials)) return null;
    var idx=data.materials.findIndex(function(x){return x&&x.id===id;}); if(idx<0) return null;
    var prev=data.materials[idx]; var next=deepMerge(deepMerge({}, prev), patch||{});
    var newPrice=roundMoney(Number(next.price)||0);
    if (roundMoney(Number(prev.price)||0)!==newPrice){
      next.priceHistory = Array.isArray(prev.priceHistory)? prev.priceHistory.slice():[];
      next.priceHistory.unshift({price:roundMoney(Number(prev.price)||0), newPrice:newPrice, at:nowISO()});
      next.priceHistory = next.priceHistory.slice(0,30); next.lastPrice = roundMoney(Number(prev.price)||0);
    }
    next.price=newPrice; next.updatedAt=nowISO(); data.materials[idx]=next; persist(); return next;
  }
  function deleteMaterial(id){
    if(!Array.isArray(data.materials)) return false;
    var before=data.materials.length; data.materials=data.materials.filter(function(x){return x&&x.id!==id;});
    if (data.materials.length!==before){ persist(); return true; } return false;
  }
  function getJournalEntries(){ return Array.isArray(data.journalEntries)? data.journalEntries.slice().sort(function(a,b){ return String(b.date||b.createdAt||'').localeCompare(String(a.date||a.createdAt||'')); }):[]; }
  function addJournalEntry(item){
    if(!Array.isArray(data.journalEntries)) data.journalEntries=[];
    var e = deepMerge({ id:'JE-'+Date.now().toString(36).toUpperCase(), createdAt:nowISO(), date:new Date().toISOString().slice(0,10), type:'expense', category:'عام', description:'', amount:0, method:'نقدي', ref:'', notes:'' }, item||{});
    e.amount = roundMoney(Number(e.amount)||0); if (e.type!=='income' && e.type!=='expense') e.type='expense';
    data.journalEntries.unshift(e); persist(); return e;
  }
  function updateJournalEntry(id, patch){
    if(!Array.isArray(data.journalEntries)) return null;
    var idx=data.journalEntries.findIndex(function(x){return x&&x.id===id;}); if(idx<0) return null;
    data.journalEntries[idx]=deepMerge(data.journalEntries[idx], patch||{});
    data.journalEntries[idx].amount=roundMoney(Number(data.journalEntries[idx].amount)||0);
    data.journalEntries[idx].updatedAt=nowISO(); persist(); return data.journalEntries[idx];
  }
  function deleteJournalEntry(id){
    if(!Array.isArray(data.journalEntries)) return false;
    var before=data.journalEntries.length; data.journalEntries=data.journalEntries.filter(function(x){return x&&x.id!==id;});
    if (data.journalEntries.length!==before){ persist(); return true; } return false;
  }
  function _inRange(dateStr, from, to){
    var d=new Date(dateStr||0); if(isNaN(d.getTime())) return false;
    if(from && d < from) return false;
    if(to && d > to) return false; return true;
  }
  function getAccountingReport(range){
    var from = range&&range.from ? new Date(range.from) : null;
    var to = range&&range.to ? new Date(range.to) : null;
    if (from) from.setHours(0,0,0,0); if (to) to.setHours(23,59,59,999);
    var orders=(data.orders||[]).filter(function(o){
      if(!o) return false; if(/ملغي|cancell/i.test(String(o.status||''))) return false;
      return _inRange(o.createdAt||o.date, from, to);
    });
    var orderRevenue = orders.reduce(function(s,o){ return s + (Number(o.total||o.amount||0)||0); },0);
    var orderVat = orders.reduce(function(s,o){ return s + (Number(o.vatAmount||0)||0); },0);
    var paid = orders.reduce(function(s,o){ return s + (Number(o.amountPaid||o.paid||0)||0); },0);
    var manual = (data.manualServices||[]).filter(function(m){ return m && m.active!==false && _inRange(m.createdAt, from, to); });
    var manualRevenue = manual.reduce(function(s,m){ return s + (Number(m.price||0)||0); },0);
    var entries=(data.journalEntries||[]).filter(function(e){ return e && _inRange(e.date||e.createdAt, from, to); });
    var incomeExtra = entries.filter(function(e){return e.type==='income';}).reduce(function(s,e){return s+(Number(e.amount)||0);},0);
    var expenses = entries.filter(function(e){return e.type!=='income';}).reduce(function(s,e){return s+(Number(e.amount)||0);},0);
    var totalRevenue = roundMoney(orderRevenue + manualRevenue + incomeExtra);
    var netProfit = roundMoney(totalRevenue - expenses);
    return { from:from?from.toISOString():null, to:to?to.toISOString():null, ordersCount:orders.length,
      orderRevenue:roundMoney(orderRevenue), manualRevenue:roundMoney(manualRevenue), incomeExtra:roundMoney(incomeExtra),
      totalRevenue:totalRevenue, expenses:roundMoney(expenses), netProfit:netProfit, vatAmount:roundMoney(orderVat),
      collected:roundMoney(paid), outstanding:roundMoney(Math.max(0,orderRevenue-paid)), entriesCount:entries.length };
  }
  /* ------------------------------------------------------------------------
     Public API
     ------------------------------------------------------------------------ */
  function get() {
    return data;
  }

  function save(nextData, options) {
    if (nextData && typeof nextData === 'object') {
      data = mergeWithDefaults(nextData);
    }
    return persist(options || {});
  }

  function update(mutator, options) {
    if (typeof mutator === 'function') mutator(data);
    return persist(options || {});
  }

  function getItem(collection, id) {
    return (data[collection] || []).find(function (item) { return item.id === id; }) || null;
  }

  function addItem(collection, item) {
    if (!Array.isArray(data[collection])) data[collection] = [];
    var entry = deepMerge({
      id: uid(collection.slice(0, 3)),
      active: true,
      createdAt: nowISO()
    }, item || {});
    entry.id = entry.id || uid(collection.slice(0, 3));
    data[collection].push(entry);
    persist();
    return entry.id;
  }

  function updateItem(collection, id, patch) {
    var list = data[collection] || [];
    var index = list.findIndex(function (item) { return item.id === id; });
    if (index === -1) return false;
    list[index] = deepMerge(list[index], patch || {});
    persist();
    return true;
  }

  function removeItem(collection, id) {
    var list = data[collection] || [];
    var next = list.filter(function (item) { return item.id !== id; });
    if (next.length === list.length) return false;
    data[collection] = next;
    persist();
    return true;
  }

  // دمج الطلبات/الرسائل الواردة من Firestore مع المحفوظ محليًا (بدون حذف أي عنصر).
  function mergeRemoteRecords(collection, records) {
    if (!Array.isArray(records)) return 0;
    if (!Array.isArray(data[collection])) data[collection] = [];
    var list = data[collection];
    var byId = {};
    list.forEach(function (item) {
      if (item && item.id != null) byId[String(item.id)] = item;
    });
    var added = 0;
    var touched = false;
    records.forEach(function (record) {
      if (!record || typeof record !== 'object') return;
      var key = record.id != null ? String(record.id) : '';
      if (!key) return;
      var local = byId[key];
      if (local) {
        if (record._cloudId && local._cloudId !== record._cloudId) {
          local._cloudId = record._cloudId;
          touched = true;
        }
        if (record.status && record.status !== local.status) {
          local.status = record.status;
          touched = true;
        }
      } else {
        list.push(record);
        byId[key] = record;
        added++;
      }
    });
    if (added) {
      list.sort(function (a, b) {
        return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
      });
      touched = true;
    }
    if (touched) {
      persistLocal(false);
      notify('cloud-' + collection);
    }
    return added;
  }

  function moveItem(collection, id, direction) {
    var list = data[collection] || [];
    var index = list.findIndex(function (item) { return item.id === id; });
    if (index === -1) return false;
    var target = index + (direction === 'up' || direction < 0 ? -1 : 1);
    if (target < 0 || target >= list.length) return false;
    var temp = list[index];
    list[index] = list[target];
    list[target] = temp;
    persist();
    return true;
  }

  function campaignStats(id) {
    if (!id || !data.campaignStats) return null;
    var stats = data.campaignStats[id];
    return stats ? clone(stats) : null;
  }

  function trackCampaign(id, action) {
    var key = ({ impression: 'impressions', click: 'clicks', dismiss: 'dismissals' })[action];
    if (!id || !key) return null;
    if (!data.campaignStats || typeof data.campaignStats !== 'object') data.campaignStats = {};
    var stats = data.campaignStats[id] || { impressions: 0, clicks: 0, dismissals: 0, lastAt: null };
    stats[key] = (Number(stats[key]) || 0) + 1;
    stats.lastAt = nowISO();
    data.campaignStats[id] = stats;
    persistLocal(false);
    return stats;
  }

  function resetCampaignStats(id) {
    if (!data.campaignStats || typeof data.campaignStats !== 'object') data.campaignStats = {};
    if (id) {
      if (!data.campaignStats[id]) return false;
      delete data.campaignStats[id];
    } else {
      if (!Object.keys(data.campaignStats).length) return false;
      data.campaignStats = {};
    }
    persist({ source: 'campaign-stats' });
    return true;
  }

  // تحويل الأرقام العربية الهندية ٠-٩ +الفارسية ۰-۹ إلى الإنجليزية
  var ARABIC_DIGIT_MAP = { '٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9' };
  function normalizePhone(phone) {
    var raw = String(phone == null ? '' : phone);
    var cleaned = raw.replace(/[٠-٩۰-۹]/g, function (ch) { return ARABIC_DIGIT_MAP[ch] || ch; });
    var digits = cleaned.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.indexOf('00') === 0) digits = digits.slice(2);
    if (digits.indexOf('0020') === 0) digits = digits.slice(4);
    if (digits.indexOf('20') === 0 && digits.length >= 12) digits = digits.slice(2);
    if (digits.indexOf('2') === 0 && digits.length === 10 && digits.charAt(0) !== '0') {
      // "1012345678" (رقم مصري/عربي بدون 0 في البداية)
      digits = '0' + digits;
    }
    if (digits.charAt(0) === '0' && digits.length > 9) digits = digits.slice(1);
    return digits;
  }

  function findCustomerByPhone(phone) {
    var key = normalizePhone(phone);
    if (!key) return null;
    return (data.customers || []).find(function (customer) {
      return normalizePhone(customer.phone) === key;
    }) || null;
  }

  function upsertCustomer(info, options) {
    options = options || {};
    info = info || {};
    var key = normalizePhone(info.phone);
    if (!key) return null;
    if (!Array.isArray(data.customers)) data.customers = [];
    var customer = findCustomerByPhone(info.phone);
    if (!customer) {
      customer = {
        id: uid('cus'),
        name: String(info.name || '').trim(),
        phone: String(info.phone || '').trim(),
        email: String(info.email || '').trim(),
        tags: [],
        points: 0,
        totalPointsEarned: 0,
        totalPointsRedeemed: 0,
        notes: '',
        consent: true,
        nextFollowUp: '',
        active: true,
        createdAt: nowISO()
      };
      data.customers.push(customer);
      if (!options.silent) {
        var welcome = Number(data.settings.loyaltyWelcomePoints || 0);
        if (data.settings.loyaltyEnabled !== false && welcome > 0) {
          customer.points += welcome;
          customer.totalPointsEarned += welcome;
        }
      }
    } else {
      if (info.name && String(info.name).trim()) customer.name = String(info.name).trim();
      if (info.email && String(info.email).trim()) customer.email = String(info.email).trim();
      if (!customer.phone && info.phone) customer.phone = String(info.phone).trim();
    }
    if (options.points && Number(options.points) > 0) {
      customer.points = Number(customer.points || 0) + Number(options.points);
      customer.totalPointsEarned = Number(customer.totalPointsEarned || 0) + Number(options.points);
    }
    customer.updatedAt = nowISO();
    return customer;
  }

  function customerStats(customer) {
    var key = normalizePhone(customer && customer.phone);
    var list = (data.orders || []).filter(function (order) {
      return key && normalizePhone(order.phone) === key;
    });
    var spent = list.reduce(function (sum, order) {
      return sum + (order.status === 'ملغي' ? 0 : Number(order.amount || 0));
    }, 0);
    return {
      orders: list.length,
      spent: spent,
      lastOrderAt: list.reduce(function (last, order) {
        return !last || String(order.createdAt || '') > String(last) ? order.createdAt : last;
      }, '')
    };
  }

  function backfillCustomers() {
    var changed = false;
    (data.orders || []).forEach(function (order) {
      if (!normalizePhone(order.phone)) return;
      var before = (data.customers || []).length;
      upsertCustomer({ name: order.name, phone: order.phone, email: order.email }, { silent: true });
      if ((data.customers || []).length !== before) changed = true;
    });
    (data.messages || []).forEach(function (message) {
      if (!normalizePhone(message.phone)) return;
      var before = (data.customers || []).length;
      upsertCustomer({ name: message.name, phone: message.phone, email: message.email }, { silent: true });
      if ((data.customers || []).length !== before) changed = true;
    });
    return changed;
  }

  /* ------------------------------------------------------------------------
     الطلبات والفواتير — ترقيم متسلسل + إيصال إلكتروني
     ------------------------------------------------------------------------ */
  var AR_WEEKDAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  function roundMoney(value) {
    return Math.round((Number(value) || 0) * 100) / 100;
  }

  function formatMoneyFixed(value, currency) {
    var number = Number(value) || 0;
    var cur = currency || (data.settings && data.settings.currency) || 'ج.م';
    return number.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' ' + cur;
  }

  function orderPrefix() {
    var prefix = data.settings ? data.settings.orderNumberPrefix : 'HE-';
    return prefix == null ? 'HE-' : String(prefix);
  }

  function orderPadding() {
    var pad = Math.floor(Number(data.settings && data.settings.orderNumberPadding));
    if (!isFinite(pad) || pad < 1) pad = 4;
    if (pad > 10) pad = 10;
    return pad;
  }

  function padOrderNumber(value) {
    var text = String(Math.max(0, Math.floor(Number(value) || 0)));
    var pad = orderPadding();
    while (text.length < pad) text = '0' + text;
    return text;
  }

  function nextOrderNumber() {
    var start = Math.floor(Number(data.settings && data.settings.orderStartNumber));
    if (!isFinite(start) || start < 1) start = 1001;
    var max = 0;
    (data.orders || []).forEach(function (order) {
      var num = Number(order && order.number);
      if (isFinite(num) && num > max) max = num;
    });
    return Math.max(start, max + 1);
  }

  function orderNoOf(order) {
    if (!order) return '—';
    if (order.orderNo) return String(order.orderNo);
    if (order.number != null && isFinite(Number(order.number))) {
      return orderPrefix() + padOrderNumber(order.number);
    }
    return String(order.id || '—');
  }

  function orderNoLabel(order) {
    var no = orderNoOf(order);
    return no.charAt(0) === '#' ? no : '#' + no;
  }

  function orderItemsOf(order) {
    var items = [];
    if (order && Array.isArray(order.items) && order.items.length) {
      order.items.forEach(function (item) {
        var qty = Math.max(1, Math.floor(Number(item.qty) || 1));
        var price = Number(item.price);
        if (!isFinite(price)) price = 0;
        items.push({
          title: String(item.title || ''),
          qty: qty,
          price: roundMoney(price),
          unit: item.unit || '',
          total: roundMoney(price * qty)
        });
      });
    } else if (order) {
      var quantity = Math.max(1, Math.floor(Number(order.quantity) || 1));
      var unitPrice = Number(order.price != null ? order.price : order.amount) || 0;
      items.push({
        title: String(order.serviceTitle || ''),
        qty: quantity,
        price: roundMoney(unitPrice),
        unit: order.unit || '',
        total: roundMoney(unitPrice * quantity)
      });
    }
    return items;
  }

  function orderTotals(order) {
    var items = orderItemsOf(order);
    var subtotal = roundMoney(items.reduce(function (sum, item) { return sum + item.total; }, 0));
    // الضريبة تُحفظ لحظة الطلب حتى لا تتغير الفواتير القديمة عند تعديل الإعدادات لاحقًا.
    var vatEnabled = order && order.vatEnabled !== undefined ? !!order.vatEnabled : false;
    var rate = order && order.vatRate !== undefined ? Number(order.vatRate) : Number(data.settings && data.settings.vatRate);
    if (!isFinite(rate) || rate < 0) rate = 0;
    var vatAmount = vatEnabled ? roundMoney(subtotal * rate / 100) : 0;
    return {
      items: items,
      subtotal: subtotal,
      vatEnabled: vatEnabled,
      vatRate: rate,
      vatAmount: vatAmount,
      total: roundMoney(subtotal + vatAmount)
    };
  }

  function orderPaymentStatus(order) {
    if (!order) return 'سيتم التأكيد عبر واتساب';
    if (order.paymentStatus) return String(order.paymentStatus);
    var method = String(order.paymentMethod || '');
    var type = String(order.paymentType || '');
    if (/عند الاستلام/.test(method) || /cash/i.test(type)) return 'الدفع عند الاستلام (كاش)';
    if (/تحويل|بنك|bank|instapay|إنستا|انستا|فودافون|محفظة|wallet/i.test(method) || /bank|instapay|wallet|transfer/i.test(type)) {
      return 'في انتظار التحويل عبر ' + method;
    }
    if (/كاش|نقد/i.test(method)) return 'في انتظار الدفع عبر ' + method;
    return method ? 'في انتظار تأكيد الدفع عبر ' + method : 'سيتم التأكيد عبر واتساب';
  }

  function invoiceDateParts(value) {
    var date = value ? new Date(value) : new Date();
    if (isNaN(date.getTime())) date = new Date();
    var day = AR_WEEKDAYS[date.getDay()];
    var time = '';
    try {
      day = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(date);
      time = new Intl.DateTimeFormat('ar-EG', { hour: 'numeric', minute: '2-digit', hour12: true }).format(date);
    } catch (error) { /* fallback below */ }
    if (!time) {
      var hours = date.getHours();
      var suffix = hours < 12 ? 'ص' : 'م';
      var hour12 = hours % 12 || 12;
      time = hour12 + ':' + (date.getMinutes() < 10 ? '0' : '') + date.getMinutes() + ' ' + suffix;
    }
    var two = function (num) { return num < 10 ? '0' + num : String(num); };
    return {
      day: String(day).replace(/[\u200e\u200f]/g, ''),
      date: two(date.getDate()) + '/' + two(date.getMonth() + 1) + '/' + date.getFullYear(),
      time: String(time).replace(/[\u200e\u200f]/g, '')
    };
  }

  function formatPercent(value) {
    var rate = Number(value);
    if (!isFinite(rate)) rate = 0;
    return String(Math.round(rate * 100) / 100);
  }

  // إيصال إلكتروني نصي جاهز للواتساب — يتحدّث اسم الموقع تلقائيًا من الإعدادات
  function buildInvoice(order, options) {
    var opts = options || {};
    var toCustomer = opts.recipient === 'customer';
    var s = data.settings || {};
    var siteName = s.siteName || 'نِيون ميديا';
    var currency = (order && order.currency) || s.currency || 'ج.م';
    var totals = orderTotals(order || {});
    var when = invoiceDateParts(order && order.createdAt);
    var sep = '------------------------------';
    var lines = [];

    lines.push((toCustomer ? 'فاتورة طلبك من (' : 'طلب جديد من (') + siteName + ')');
    lines.push(sep);
    lines.push('رقم الطلب: ' + orderNoLabel(order));
    lines.push('اليوم: ' + when.day);
    lines.push('التاريخ: ' + when.date);
    lines.push('الوقت: ' + when.time);
    lines.push('حالة الدفع: ' + orderPaymentStatus(order));
    lines.push(sep);
    lines.push('');
    lines.push('بيانات العميل:');
    lines.push('* الاسم: ' + ((order && order.name) || '—'));
    lines.push('* الجوال: ' + ((order && order.phone) || '—'));
    lines.push('* نوع الطلب: ' + ((order && (order.orderType || order.serviceTitle)) || '—'));
    lines.push('* ملاحظات: ' + ((order && order.notes) || 'لا يوجد'));
    lines.push('');
    lines.push('تفاصيل المنتجات أو الخدمات:');
    if (totals.items.length) {
      totals.items.forEach(function (item) {
        lines.push('* ' + (item.title || '—'));
        lines.push('   الكمية: ' + item.qty + ' × ' + formatMoneyFixed(item.price, currency) + ' = ' + formatMoneyFixed(item.total, currency));
      });
    } else {
      lines.push('* —');
    }
    lines.push('');
    lines.push(sep);
    if (totals.vatEnabled) {
      // بيانات الضريبة فقط — بدون سطر «السعر قبل الضريبة».
      lines.push('ضريبة القيمة المضافة (' + formatPercent(totals.vatRate) + '%): ' + formatMoneyFixed(totals.vatAmount, currency));
      if (s.taxNumber) lines.push('الرقم الضريبي: ' + s.taxNumber);
    }
    lines.push('الإجمالي: ' + formatMoneyFixed(totals.total, currency));

    if (order && (order.paymentValue || order.paymentInstructions)) {
      lines.push('');
      lines.push(sep);
      lines.push('بيانات الدفع (' + (order.paymentMethod || 'تحويل بنكي') + '):');
      if (order.paymentValue) lines.push(String(order.paymentValue));
      if (order.paymentInstructions) lines.push(String(order.paymentInstructions));
    }

    if (s.invoiceNote) {
      lines.push('');
      lines.push(sep);
      lines.push(String(s.invoiceNote)
        .replace(/\{siteName\}/g, siteName)
        .replace(/\{orderNo\}/g, orderNoLabel(order))
        .replace(/\{total\}/g, formatMoneyFixed(totals.total, currency)));
    }

    return lines.join('\n');
  }

  /* ============================================================
     الإيصالات والفواتير الاستلامية
     ============================================================ */

  // الدفعات المسجلة لهذا الطلب (مصفوفة)
  function orderPaymentsOf(order) {
    if (!order) return [];
    if (!Array.isArray(order.payments)) order.payments = [];
    return order.payments;
  }

  // المدفوع (من الدفعات + المبالغ اليدوية fallback للطلبات القديمة)
  function orderPaid(order) {
    if (!order) return 0;
    var manual = (order.amountPaid != null && isFinite(Number(order.amountPaid))) ? Number(order.amountPaid) : 0;
    var sum = orderPaymentsOf(order).reduce(function (s, p) { return s + (Number(p && p.amount) || 0); }, 0);
    return roundMoney(sum || manual);
  }

  // الباقي المستحق على العميل
  function orderBalance(order) {
    var totals = orderTotals(order || {}).total;
    return Math.max(0, roundMoney(totals - orderPaid(order)));
  }

  // أرقام ومعلومات الإيصال العرضي
  function orderReceiptNo(order) {
    if (!order) return '';
    if (order.receiptNo) return String(order.receiptNo);
    var stem = orderNoLabel(order);
    return stem; // نفس رقم الطلب لكل إيصال (العميل يربط بينهما)
  }

  function receiptBucket(order) {
    if (!order) return [];
    if (!Array.isArray(order.receipts)) order.receipts = [];
    return order.receipts;
  }

  // الإيصال الفعلي لكل دفعة (يعاد توليدها عند الحاجة)
  function buildReceiptEntry(order, payment, options) {
    var opts = options || {};
    var totals = orderTotals(order || {});
    var paid = orderPaid(order);
    var balance = Math.max(0, roundMoney(totals.total - paid));
    var kind = opts.kind || (payment ? 'advance' : (balance === 0 ? 'final' : 'expected'));
    var when = invoiceDateParts((payment && payment.paidAt) || (payment && payment.date) || (order && order.createdAt));
    return {
      id: (payment && payment.id) ? payment.id : 'RCP-' + (order && order.orderNo ? order.orderNo : Date.now().toString(36).toUpperCase()),
      orderId: order ? order.id : null,
      orderNo: order ? orderNoLabel(order) : '',
      kind: kind,
      amount: payment ? roundMoney(Number(payment.amount) || 0) : 0,
      paidSoFar: paid,
      balance: balance,
      subtotal: totals.subtotal,
      vatIncluded: !!totals.vatEnabled,
      vatRate: totals.vatRate,
      vatAmount: totals.vatAmount,
      total: totals.total,
      customerName: (order && order.name) || '',
      customerPhone: (order && order.phone) || '',
      customerEmail: (order && order.customerEmail) || '',
      method: (payment && payment.method) || (order && order.paymentMethod) || '',
      date: when.date,
      time: when.time,
      day: when.day,
      createdAt: (payment && payment.createdAt) || nowISO(),
      paidAt: (payment && payment.paidAt) || (order && order.paidAt) || null,
      status: balance === 0 ? 'collected' : 'pending',
      currency: (order && order.currency) || (data.settings && data.settings.currency) || 'ج.م'
    };
  }

  // بناء الفاتورة الاستلامية (نص للواتساب/نسخ/معاينة)
  function buildAdvanceReceipt(order, options) {
    var opts = options || {};
    if (!order) return 'لا يوجد طلب.';
    var s = data.settings || {};
    var siteName = s.siteName || 'نِيون ميديا';
    var currency = (order && order.currency) || s.currency || 'ج.م';
    var totals = orderTotals(order || {});
    var paid = orderPaid(order);
    var balance = Math.max(0, roundMoney(totals.total - paid));
    var when = invoiceDateParts(order && order.createdAt);
    var receiptNo = orderReceiptNo(order);
    var sep = '------------------------------';
    var lines = [];

    lines.push('إيصال استلام مقدم — ' + siteName);
    lines.push(sep);
    lines.push('رقم الإيصال: ' + receiptNo);
    lines.push('رقم الطلب: ' + orderNoLabel(order));
    lines.push('اليوم: ' + when.day);
    lines.push('التاريخ: ' + when.date);
    lines.push('الوقت: ' + when.time);
    lines.push('حالة الدفع: ' + (balance === 0 ? 'مكتمل الدفع' : 'متبقي دفع'));
    lines.push(sep);
    lines.push('بيانات العميل:');
    lines.push('* الاسم: ' + ((order && order.name) || '—'));
    lines.push('* الجوال: ' + ((order && order.phone) || '—'));
    lines.push('* نوع الطلب: ' + ((order && (order.orderType || order.serviceTitle)) || '—'));
    lines.push('* ملاحظات: ' + ((order && order.notes) || 'لا يوجد'));
    lines.push('');
    lines.push('تفاصيل الطلب:');
    totals.items.forEach(function (item) {
      lines.push('* ' + (item.title || '—'));
      lines.push('   الكمية: ' + item.qty + ' × ' + formatMoneyFixed(item.price, currency) + ' = ' + formatMoneyFixed(item.total, currency));
    });
    lines.push('');
    lines.push(sep);
    if (totals.vatEnabled) {
      lines.push('ضريبة القيمة المضافة (' + formatPercent(totals.vatRate) + '%): ' + formatMoneyFixed(totals.vatAmount, currency));
      if (s.taxNumber) lines.push('الرقم الضريبي: ' + s.taxNumber);
    }
    lines.push('الإجمالي: ' + formatMoneyFixed(totals.total, currency));
    lines.push('المدفوع: ' + formatMoneyFixed(paid, currency));
    lines.push('الباقي: ' + formatMoneyFixed(balance, currency));
    lines.push('');
    lines.push(sep);
    lines.push('إيصال استلام مقدم — وثيقة غير ملزمة ضريبيًا لحين صدور"إيصال ضريبي نهائي" بعد التسليم وقفل الطلب.');
    if (s.invoiceNote) {
      lines.push(String(s.invoiceNote)
        .replace(/\{siteName\}/g, siteName)
        .replace(/\{orderNo\}/g, orderNoLabel(order))
        .replace(/\{total\}/g, formatMoneyFixed(totals.total, currency)));
    }
    return lines.join('\n');
  }

  // تسجيل دفعة مقدم جديدة لهذا الطلب
  function addOrderPayment(orderId, payment) {
    if (!orderId) return null;
    var order = (data.orders || []).find(function (x) { return x.id === orderId; });
    if (!order) return null;
    if (!Array.isArray(order.payments)) order.payments = [];
    var amount = roundMoney(Number(payment && payment.amount) || 0);
    if (!isFinite(amount) || amount <= 0) return null;
    var now = nowISO();
    var entry = {
      id: 'PAY-' + Date.now().toString(36).toUpperCase(),
      amount: amount,
      method: String((payment && payment.method) || 'تحويل بنكي').trim(),
      notes: String((payment && payment.notes) || '').trim(),
      paidAt: (payment && payment.paidAt) || now,
      createdAt: now
    };
    order.payments.push(entry);
    if (!Array.isArray(order.receipts)) order.receipts = [];
    var receipt = buildReceiptEntry(order, entry, { kind: 'advance' });
    order.receipts.push(receipt);

    var paid = orderPaid(order);
    var totals = orderTotals(order);
    order.amountPaid = paid;
    order.balance = Math.max(0, roundMoney(totals.total - paid));
    if (order.balance <= 0) {
      order.paymentStatus = 'مدفوع';
      order.paidAt = now;
      receipt.status = 'collected';
      order.receipts[order.receipts.length - 1] = receipt;
    } else if (paid > 0) {
      order.paymentStatus = 'دفع مقدم';
      if (!order.paidAt) order.paidAt = now;
      receipt.status = 'paid';
      order.receipts[order.receipts.length - 1] = receipt;
    }
    order.updatedAt = now;
    persistLocal(true);
    notify('order-payment');
    return { payment: entry, receipt: receipt, paid: paid, balance: order.balance };
  }

  // كل إيصالات/فواتير الطلبات (بدون القائمة القديمة أو المرفقات)
  function getAllReceipts() {
    var out = [];
    (data.orders || []).forEach(function (order) {
      if (!order) return;
      var receipts = Array.isArray(order.receipts) ? order.receipts : [];
      if (!receipts.length) {
        if (orderTotals(order).total > 0) {
          out.push(buildReceiptEntry(order, null, { kind: 'expected' }));
        }
        return;
      }
      receipts.forEach(function (r) { if (r) out.push(r); });
    });
    return out;
  }

  // إيصال ضريبي نهائي (يضيف أيضًا لقائمة الإيصالات)
  function recordFinalReceipt(orderId) {
    var order = (data.orders || []).find(function (x) { return x.id === orderId; });
    if (!order) return null;
    if (!Array.isArray(order.receipts)) order.receipts = [];
    var entry = buildReceiptEntry(order, null, { kind: 'final' });
    entry.status = 'issued';
    order.receipts.push(entry);
    if (!data.receipts) data.receipts = [];
    data.receipts.push(entry);
    order.updatedAt = nowISO();
    persistLocal(true);
    notify('final-receipt');
    return entry;
  }

  // إيصال ضريبي معتمد يُصدر من لوحة التحكم بعد تنفيذ الطلب واستلام العميل.
  function buildTaxReceipt(order, options) {
    var opts = options || {};
    var s = data.settings || {};
    var siteName = s.siteName || 'نِيون ميديا';
    var currency = (order && order.currency) || s.currency || 'ج.م';
    var totals = orderTotals(order || {});
    var when = invoiceDateParts(order && order.createdAt);
    var done = order && order.executedAt ? invoiceDateParts(order.executedAt) : null;
    var sep = '----------------------------------------';
    var lines = [];

    lines.push('إيصال ضريبي معتمد — ' + siteName);
    lines.push(sep);
    if (s.taxNumber) lines.push('الرقم الضريبي: ' + s.taxNumber);
    lines.push('رقم الإيصال: ' + orderNoLabel(order));
    lines.push('تاريخ الإصدار: ' + when.day + ' ' + when.date + ' — ' + when.time);
    if (done) lines.push('تاريخ التنفيذ: ' + done.day + ' ' + done.date + ' — ' + done.time);
    lines.push('حالة الدفع: ' + orderPaymentStatus(order));
    lines.push(sep);
    lines.push('بيانات العميل:');
    lines.push('* الاسم: ' + ((order && order.name) || '—'));
    lines.push('* الجوال: ' + ((order && order.phone) || '—'));
    lines.push('');
    lines.push('الخدمات المنفذة:');
    if (totals.items.length) {
      totals.items.forEach(function (item) {
        lines.push('* ' + (item.title || '—'));
        lines.push('   الكمية: ' + item.qty + ' × ' + formatMoneyFixed(item.price, currency) + ' = ' + formatMoneyFixed(item.total, currency));
      });
    } else {
      lines.push('* —');
    }
    lines.push(sep);
    if (totals.vatEnabled) {
      lines.push('ضريبة القيمة المضافة (' + formatPercent(totals.vatRate) + '%): ' + formatMoneyFixed(totals.vatAmount, currency));
    }
    lines.push(totals.vatEnabled ? 'الإجمالي (شامل الضريبة): ' + formatMoneyFixed(totals.total, currency) : 'الإجمالي: ' + formatMoneyFixed(totals.total, currency));
    lines.push(sep);
    lines.push('تم تنفيذ الطلب وتسليمه للعميل بنجاح.');
    lines.push('هذا الإيصال معتمد إلكترونيًا من موقع ' + siteName + '.');
    lines.push('للتواصل: ' + (s.phone || '—') + (s.email ? ' — ' + s.email : ''));
    if (opts.includeNote !== false && s.invoiceNote) {
      lines.push('');
      lines.push(String(s.invoiceNote)
        .replace(/\{siteName\}/g, siteName)
        .replace(/\{orderNo\}/g, orderNoLabel(order))
        .replace(/\{total\}/g, formatMoneyFixed(totals.total, currency)));
    }
    return lines.join('\n');
  }

  /* ------------------------------------------------------------------------
     إشعارات الجوال للمالك — عبر ntfy.sh (بدون سيرفر وبدون رسوم)
     الموقع يرسل POST JSON إلى ntfy على الموضوع السري، وتطبيق ntfy على جوال
     المالك (مشترك بنفس الموضوع) يستقبلها كإشعار نظام فوري زي واتساب.
     ------------------------------------------------------------------------
     - تعمل فقط عند تفعيلها من لوحة التحكم مع موضوع سري صحيح.
     - اسم الموضوع يُقرأ من الإعدادات (المتزامنة مع Firebase) ولا يُكتب في الكود.
     - fire-and-forget: أي فشل لا يؤثر على إنشاء الطلب أو الرسالة.
     ---------------------------------------------------------------------- */
  var NTFY_URL = 'https://ntfy.sh/';
  var NTFY_TOPIC_RE = /^[A-Za-z0-9_-]{1,64}$/;

  function phonePushTopic() {
    var raw = String((data.settings && data.settings.pushTopic) || '').trim();
    if (!raw) return '';
    // يقبل لصق رابط الموضوع كامل (https://ntfy.sh/neon-xxx) ويستخرج الاسم منه
    var match = raw.match(/ntfy\.sh\/([A-Za-z0-9_-]+)/);
    var topic = match ? match[1] : raw;
    return NTFY_TOPIC_RE.test(topic) ? topic : '';
  }

  function sendPhonePush(title, body, opts) {
    var settings = data.settings || {};
    if (settings.pushEnabled === false) return Promise.resolve(false);
    var topic = phonePushTopic();
    var serverPush = location && /^https?:$/.test(location.protocol)
      ? '/.netlify/functions/notify-push' : '';
    if (!topic && !serverPush) return Promise.resolve(false);

    var options = opts || {};
    var payload = {
      topic: topic,
      title: String(title || '🔔 إشعار جديد').substring(0, 120),
      message: String(body || '').substring(0, 500),
      // ntfy في وضع JSON يقبل الأولوية كرقم فقط: 1=min · 3=default · 4=high · 5=urgent (أعلى صوت واهتزاز)
      priority: Number(options.priority) > 0 ? Math.min(4, Math.floor(Number(options.priority))) : 4,
      tags: options.tags || ['bell', 'loudspeaker'],
      click: options.click || 'https://neon-media-studio.netlify.app/admin.html'
    };

    try {
      var request = fetch(serverPush || NTFY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serverPush ? {
          title: payload.title,
          message: payload.message,
          priority: payload.priority,
          tags: payload.tags,
          click: payload.click
        } : payload)
      });
      return request.then(function (response) {
        if (!response || !response.ok) {
          throw new Error('ntfy HTTP ' + (response ? response.status : 'unknown'));
        }
        return true;
      }).catch(function (error) {
        console.warn('[NeonStore] تعذر إرسال إشعار الجوال:', error);
        return false;
      });
    } catch (error) {
      return Promise.resolve(false);
    }
  }

  function addOrder(order, options) {
    var entry = deepMerge({
      id: '',
      status: 'جديد',
      createdAt: nowISO()
    }, order || {});

    // ترقيم متسلسل رقمي + بادئة قابلة للتعديل من الإعدادات (مثال: HE-1001)
    // يمكن تمرير رقم محجوز من العدّاد السحابي ليكون فريدًا بين كل الزوار.
    var reserved = options && Number(options.sequence);
    var sequence = isFinite(reserved) && reserved > 0 ? Math.floor(reserved) : nextOrderNumber();
    entry.number = sequence;
    entry.numberPrefix = orderPrefix();
    entry.orderNo = entry.numberPrefix + padOrderNumber(sequence);
    entry.id = entry.orderNo;

    // تثبيت قيم الضريبة وقت إنشاء الطلب
    if (entry.vatEnabled === undefined) entry.vatEnabled = !!(data.settings && data.settings.vatEnabled);
    if (entry.vatRate === undefined) entry.vatRate = Number(data.settings && data.settings.vatRate) || 0;

    var totals = orderTotals(entry);
    entry.items = totals.items;
    entry.subtotal = totals.subtotal;
    entry.vatAmount = totals.vatAmount;
    entry.total = totals.total;
    entry.amount = totals.total;
    entry.amountPaid = 0;
    entry.balance = totals.total;
    if (!Array.isArray(entry.payments)) entry.payments = [];
    entry.receipts = entry.receipts || [];
    // إيصال استلام مقدم تلقائي — يشير للإجمالي + الباقي (0 دفع فعلاً عند إنشاء الطلب)
    entry.receipts.push(buildReceiptEntry(entry, null, { kind: 'expected' }));
    if (!Array.isArray(data.receipts)) data.receipts = [];
    data.receipts.push(entry.receipts[entry.receipts.length - 1]);

    if (!Array.isArray(data.orders)) data.orders = [];
    data.orders.unshift(entry);

    var customer = upsertCustomer({ name: entry.name, phone: entry.phone, email: entry.email });
    if (customer && data.settings.loyaltyEnabled !== false && Number(entry.subtotal) > 0) {
      var earned = Math.floor(Number(entry.subtotal) * Number(data.settings.loyaltyPointsPerCurrency || 0));
      if (earned > 0) {
        customer.points = Number(customer.points || 0) + earned;
        customer.totalPointsEarned = Number(customer.totalPointsEarned || 0) + earned;
        entry.pointsEarned = earned;
      }
    }
    // صفحات الزوار لا تكتب مستند الموقع العام؛ الطلب يُرفع لمجموعته الخاصة فقط.
    persist({ cloud: !(options && options.cloud === false) });
    // تحديث مسودة الإقرار الضريبي للفترة تلقائياً
    try { autoFileTaxForOrder(entry); } catch (e) { /* ignore */ }

    // إشعار جوال فوري للمالك (ntfy) — لا يوقف الطلب ولا يظهر للعميل.
    if (!(options && options.silentPush)) {
      var pushLines = [
        '👤 الاسم: ' + (entry.name || 'عميل'),
        '📦 الخدمة: ' + (entry.serviceTitle || entry.orderType || 'خدمة'),
        '💰 المبلغ: ' + formatMoneyFixed(entry.total)
      ];
      if (entry.phone) pushLines.push('📞 الهاتف: ' + entry.phone);
      sendPhonePush(
        '🛒 طلب جديد ' + (entry.orderNo || entry.id || ''),
        pushLines.join('\n')
      );
    }
    return entry;
  }

  function isApprovedReview(item) {
    if (!item || item.active === false) return false;
    if (item.status === 'مرفوض' || item.status === 'قيد المراجعة') return false;
    if (item.status === 'معتمد' || item.status === 'مقبول' || item.approved === true) return true;
    // عنصر قديم أو أضافه المشرف يدويًا دون حالة → يُعتبر معتمدًا.
    return !item.status;
  }

  function addReview(review, options) {
    var entry = deepMerge({
      id: 'REV-' + Date.now().toString(36).toUpperCase(),
      status: 'قيد المراجعة',
      active: false,
      rating: 5,
      recommend: true,
      createdAt: nowISO()
    }, review || {});
    entry.rating = Math.max(1, Math.min(5, Math.round(Number(entry.rating) || 5)));
    ['quality', 'speed', 'communication'].forEach(function (key) {
      if (entry[key] !== undefined && entry[key] !== null && entry[key] !== '') {
        entry[key] = Math.max(1, Math.min(5, Math.round(Number(entry[key]) || 5)));
      } else {
        delete entry[key];
      }
    });
    if (!Array.isArray(data.reviews)) data.reviews = [];
    data.reviews.unshift(entry);
    if (entry.phone) upsertCustomer({ name: entry.name, phone: entry.phone, email: entry.email });
    persist({ cloud: !(options && options.cloud === false) });
    if (!(options && options.silentPush)) {
      sendPhonePush(
        '⭐ تقييم خدمة جديد — ' + entry.rating + '/5',
        (entry.name || 'عميل') + ' · ' + (entry.serviceTitle || 'خدمة') + ': ' +
          String(entry.comment || '').replace(/\s+/g, ' ').trim().substring(0, 120)
      );
    }
    return entry;
  }

  function reviewsStats() {
    var list = Array.isArray(data.reviews) ? data.reviews : [];
    var approved = list.filter(isApprovedReview);
    var pending = list.filter(function (item) {
      return item && item.status === 'قيد المراجعة';
    });
    var sum = approved.reduce(function (total, item) {
      return total + (Number(item.rating) || 0);
    }, 0);
    var distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    approved.forEach(function (item) {
      var stars = Math.max(1, Math.min(5, Math.round(Number(item.rating) || 5)));
      distribution[stars] += 1;
    });
    return {
      total: list.length,
      approved: approved.length,
      pending: pending.length,
      average: approved.length ? Math.round((sum / approved.length) * 10) / 10 : 0,
      recommendRate: approved.length
        ? Math.round(approved.filter(function (item) { return item.recommend !== false; }).length / approved.length * 100)
        : 0,
      distribution: distribution
    };
  }

  function addMessage(message, options) {
    var entry = deepMerge({
      id: 'MSG-' + Date.now().toString(36).toUpperCase(),
      status: 'جديد',
      createdAt: nowISO()
    }, message || {});
    if (!Array.isArray(data.messages)) data.messages = [];
    data.messages.unshift(entry);
    upsertCustomer({ name: entry.name, phone: entry.phone, email: entry.email });
    persist({ cloud: !(options && options.cloud === false) });
    // إشعار جوال فوري للمالك (ntfy) — لا يوقف الرسالة.
    if (!(options && options.silentPush)) {
      var msgLines = [
        '👤 الاسم: ' + (entry.name || 'زائر')
      ];
      if (entry.phone) msgLines.push('📞 الهاتف: ' + entry.phone);
      if (entry.service) msgLines.push('📦 الخدمة: ' + entry.service);
      msgLines.push('💬 الرسالة: ' + String(entry.message || '').replace(/\s+/g, ' ').trim().substring(0, 180));
      sendPhonePush(
        '💬 رسالة جديدة من الموقع',
        msgLines.join('\n')
      );
    }
    return entry;
  }

  function usePoints(customerId, points) {
    var customer = getItem('customers', customerId);
    if (!customer) return false;
    var amount = Math.max(0, Math.min(Number(points || 0), Number(customer.points || 0)));
    if (!amount) return false;
    customer.points = Number(customer.points || 0) - amount;
    customer.totalPointsRedeemed = Number(customer.totalPointsRedeemed || 0) + amount;
    persist();
    return true;
  }

  function checkPassword(password) {
    var stored = data.settings.adminPasswordHash;
    if (!stored) return false;
    return hashPassword(password) === stored;
  }

  function setPassword(newPassword) {
    data.settings.adminPasswordHash = hashPassword(newPassword);
    persist();
  }

  function keepLocalSecrets(target) {
    var current = (data && data.settings) || {};
    if (!target || typeof target !== 'object') return target;
    target.settings = target.settings || {};
    CLOUD_SETTING_SECRETS.forEach(function (key) {
      if (current[key] !== undefined) target.settings[key] = clone(current[key]);
    });
    return target;
  }

  function reset() {
    var fresh = mergeWithDefaults({});
    data = keepLocalSecrets(fresh);
    try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
    persist({ cloud: true, source: 'reset' });
  }

  function exportJSON() {
    var copy = clone(data);
    if (copy && copy.settings && typeof copy.settings === 'object') {
      CLOUD_SETTING_SECRETS.forEach(function (key) { delete copy.settings[key]; });
    }
    return JSON.stringify(copy, null, 2);
  }

  function importJSON(text) {
    var parsed;
    if (typeof text === 'string') {
      parsed = JSON.parse(text);
    } else {
      parsed = text;
    }
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('ملف غير صالح');
    }
    data = keepLocalSecrets(mergeWithDefaults(parsed));
    persist({ source: 'import' });
    return true;
  }

  function getStats() {
    var orders = data.orders || [];
    var reviewStats = reviewsStats();
    var revenue = orders.reduce(function (sum, order) {
      var value = Number(order.amount) || 0;
      if (order.status !== 'ملغي' && order.status !== 'مرفوض') sum += value;
      return sum;
    }, 0);
    return {
      services: activeItems('services').length,
      works: activeItems('works').length,
      testimonials: activeItems('testimonials').length,
      packages: activeItems('packages').length,
      orders: orders.length,
      newOrders: orders.filter(function (order) { return order.status === 'جديد'; }).length,
      messages: (data.messages || []).length,
      newMessages: (data.messages || []).filter(function (msg) { return msg.status === 'جديد'; }).length,
      customers: (data.customers || []).length,
      reviews: reviewStats.approved,
      pendingReviews: reviewStats.pending,
      averageRating: reviewStats.average,
      revenue: revenue,
      currency: data.settings.currency,
      dataSize: dataSize()
    };
  }

  function subscribe(listener) {
    if (typeof listener !== 'function') return function () {};
    listeners.add(listener);
    return function () { listeners.delete(listener); };
  }

  function whatsappLink(text) {
    var digits = String(data.settings.whatsapp || '').replace(/\D/g, '');
    var suffix = text ? '?text=' + encodeURIComponent(text) : '';
    return 'https://wa.me/' + digits + suffix;
  }

  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      var incoming = mergeWithDefaults(JSON.parse(event.newValue));
      if (JSON.stringify(incoming) === JSON.stringify(data)) return;
      data = incoming;
      notify('storage');
    } catch (error) {
      /* ignore */
    }
  });

  window.NeonStore = {
    DEFAULTS: DEFAULTS,
    STORAGE_KEY: STORAGE_KEY,
    ready: ready,
    get: get,
    save: save,
    update: update,
    reset: reset,
    subscribe: subscribe,
    getItem: getItem,
    addItem: addItem,
    updateItem: updateItem,
    removeItem: removeItem,
    mergeRemoteRecords: mergeRemoteRecords,
    moveItem: moveItem,
    campaignStats: campaignStats,
    trackCampaign: trackCampaign,
    resetCampaignStats: resetCampaignStats,
    activeItems: activeItems,
    addOrder: addOrder,
    addMessage: addMessage,
    addReview: addReview,
    isApprovedReview: isApprovedReview,
    reviewsStats: reviewsStats,
    sendPhonePush: sendPhonePush,
    // Tax
    taxPeriodKey: taxPeriodKey,
    taxPeriodLabel: taxPeriodLabel,
    getTaxFilings: getTaxFilings,
    upsertTaxFiling: upsertTaxFiling,
    markTaxFilingFiled: markTaxFilingFiled,
    createTaxFilingFromRange: createTaxFilingFromRange,
    computeTaxPeriod: computeTaxPeriod,
    autoFileTaxForOrder: autoFileTaxForOrder,
    // Manual services
    getManualServices: getManualServices,
    addManualService: addManualService,
    updateManualService: updateManualService,
    deleteManualService: deleteManualService,
    // Materials & Journal & Accounting
    getMaterials: getMaterials,
    addMaterial: addMaterial,
    updateMaterial: updateMaterial,
    deleteMaterial: deleteMaterial,
    getJournalEntries: getJournalEntries,
    addJournalEntry: addJournalEntry,
    updateJournalEntry: updateJournalEntry,
    deleteJournalEntry: deleteJournalEntry,
    getAccountingReport: getAccountingReport,
    normalizePhone: normalizePhone,
    findCustomerByPhone: findCustomerByPhone,
    upsertCustomer: upsertCustomer,
    customerStats: customerStats,
    usePoints: usePoints,
    checkPassword: checkPassword,
    setPassword: setPassword,
    hashPassword: hashPassword,
    exportJSON: exportJSON,
    importJSON: importJSON,
    getStats: getStats,
    dataSize: dataSize,
    sizeLabel: sizeLabel,
    uid: uid,
    clone: clone,
    stripHtml: stripHtml,
    whatsappLink: whatsappLink,
    getCloudStatus: function () { return cloudStatus; },
    isCloudEnabled: function () { return cloudEnabled; },
    formatPrice: function (value, currency) {
      var number = Number(value) || 0;
      var cur = currency || data.settings.currency || 'ج.م';
      return number.toLocaleString('en-US') + ' ' + cur;
    },
    formatMoneyFixed: formatMoneyFixed,
    orderNoOf: orderNoOf,
    orderNoLabel: orderNoLabel,
    orderPaymentStatus: orderPaymentStatus,
    orderTotals: orderTotals,
    buildInvoice: buildInvoice,
    buildTaxReceipt: buildTaxReceipt,
    buildAdvanceReceipt: buildAdvanceReceipt,
    getAllReceipts: getAllReceipts,
    addOrderPayment: addOrderPayment,
    recordFinalReceipt: recordFinalReceipt,
    orderPaymentsOf: orderPaymentsOf,
    orderPaid: orderPaid,
    orderBalance: orderBalance,
    getCloudData: getCloudData,
    formatDate: function (value, withTime) {
      if (!value) return '—';
      try {
        var date = new Date(value);
        var opts = { year: 'numeric', month: 'short', day: 'numeric' };
        if (withTime) {
          opts.hour = '2-digit';
          opts.minute = '2-digit';
        }
        return date.toLocaleDateString('ar-EG', opts);
      } catch (error) {
        return String(value);
      }
    }
  };
})();

