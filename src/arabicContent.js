// Arabic copy for every translatable field of the site settings.
// A key listed here is stored per language; any key that is not listed (images,
// links, phone, colors...) is shared between Arabic and English.
export const defaultArabic = {
  site: {
    pageTitle: "cosmos4tec | برمجة أنظمة ومواقع وتطبيقات للأعمال",
    footerText: "cosmos4tec. جميع الحقوق محفوظة.",
  },
  navbar: {
    home: "الرئيسية",
    about: "من نحن",
    skills: "خدماتنا",
    packages: "الباقات",
    projects: "أعمالنا",
    contact: "تواصل معنا",
  },
  hero: {
    badge: "حلول برمجية للأعمال في العراق",
    greeting: "نبني البرنامج",
    name: "الذي يحتاجه عملك",
    subtitle: "أنظمة إدارة | مواقع وتطبيقات | منيو رقمي | ذكاء اصطناعي | تحليل بيانات",
    description: "من نظام يدير مصنعك أو شركتك، إلى موقع وتطبيق ومنيو رقمي لمطعمك، وأدوات ذكاء اصطناعي تختصر العمل اليومي. نفهم طريقة عملك أولاً، ثم نبني ما يناسبها.",
    primaryBtnText: "احكِ لنا عن مشروعك",
    secondaryBtnText: "شاهد أعمالنا",
  },
  about: {
    title: "من",
    highlight: "نحن",
    subtitle: "استوديو برمجيات يخدم الشركات والمصانع والمطاعم والفنادق",
    paragraphs: [
      "cosmos4tec استوديو برمجيات يبني أنظمة إدارة ومواقع وتطبيقات سطح مكتب، إلى جانب أدوات الذكاء الاصطناعي وتحليل البيانات.",
      "عملنا على أنظمة للمصانع والفنادق والحوالات المالية والمؤسسات التعليمية، ومنيوهات رقمية للمطاعم. إذا كان لديك عمل يدار بالورق أو بملفات متفرقة، راسلنا واشرح لنا كيف يسير اليوم.",
    ]
  },
  skills: {
    title: "ماذا",
    highlight: "نقدم لك",
    subtitle: "خدمات برمجية متكاملة، تختار منها ما يحتاجه عملك",
    items: [
      {
        id: "s1",
        title: "أنظمة إدارة وERP",
        icon: "cogs",
        desc: "إدارة الطلبات والمخزون والموظفين والفواتير للمصانع والشركات والفنادق.",
      },
      {
        id: "s2",
        title: "منيو رقمي للمطاعم",
        icon: "mobile",
        desc: "منيو بالصور والأسعار يفتح بمسح QR، بالعربي والإنجليزي.",
      },
      {
        id: "s3",
        title: "مواقع وتطبيقات",
        icon: "code",
        desc: "مواقع ويب وتطبيقات سطح مكتب مصممة حسب طريقة عملك.",
      },
      {
        id: "s4",
        title: "أدوات ذكاء اصطناعي",
        icon: "robot",
        desc: "مساعدات ذكية وأوامر صوتية وأتمتة للمهام المتكررة.",
      },
      {
        id: "s5",
        title: "تحليل البيانات",
        icon: "chart",
        desc: "نحوّل بيانات عملك إلى تقارير ورسوم واضحة تساعدك على القرار.",
      },
      {
        id: "s6",
        title: "أمن الأنظمة",
        icon: "shield",
        desc: "حماية تطبيقاتك وبياناتك من الثغرات والوصول غير المصرح به.",
      }
    ],
  },
  packages: {
    title: "باقات",
    highlight: "خدماتنا",
    subtitle: "اختر الأقرب لما تحتاجه، وراسلنا على واتساب للتفاصيل",
  },
  projectsSection: {
    title: "من",
    highlight: "أعمالنا",
    subtitle: "أنظمة إدارة وتطبيقات ومنيوهات رقمية قمنا ببنائها",
  },
  testimonials: {
    title: "آراء",
    highlight: "عملائنا",
    subtitle: "ماذا يقول أصحاب الأعمال الذين عملنا معهم",
  },
  contact: {
    title: "تواصل",
    highlight: "معنا",
    subtitle: "أخبرنا عن عملك، ونقترح عليك الحل المناسب",
    connectTitle: "راسلنا مباشرة",
    connectDescription: "أسرع طريقة هي واتساب. أرسل لنا نوع عملك وما تريد إنجازه، أو املأ النموذج وسنعود إليك.",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "واتساب",
    locationLabel: "الموقع",
    location: "",
    socialsTitle: "حساباتنا",
    formNameLabel: "الاسم",
    formNamePlaceholder: "اسمك الكامل",
    formEmailLabel: "البريد الإلكتروني",
    formEmailPlaceholder: "name@example.com",
    formSubjectLabel: "الموضوع",
    formSubjectPlaceholder: "نظام أو موقع أو منيو رقمي",
    formMessageLabel: "الرسالة",
    formMessagePlaceholder: "مرحباً، أريد أن أناقش معكم مشروعاً...",
    formSubmitText: "إرسال الرسالة",
  }
};

// Fallback translations, looked up by the project's English title. Text typed in
// the admin panel (title_ar / description_ar) always wins.
export const projectTranslations = {
  "Restaurant Digital Menu": {
    title: "منيو رقمي للمطاعم",
    description: "منيو تفاعلي للمطاعم يعرض أقسام الطعام والأطباق المميزة والأسعار.",
  },
  "Luxury hotel menu": {
    title: "منيو فندق فاخر",
    description: "منيو احترافي يفتح برمز QR لعرض وجبات الفندق.",
  },
  "Cardboard Factory Management System": {
    title: "نظام إدارة مصنع كرتون",
    description: "نظام مكتبي شامل لإدارة عمليات تصنيع الكرتون والطلبات ومتابعة سير العمل.",
  },
  "Cosmos Transfer Money Management System": {
    title: "نظام Cosmos لإدارة الحوالات المالية",
    description: "منصة لإدارة الحوالات المالية مع عرض ثلاثي الأبعاد لحركة الأموال، تساعد على كشف الاحتيال وإدارة التحويلات من الشركات إلى العملاء ومعالجة الدفع الإلكتروني.",
  },
  CosmosERP: {
    title: "CosmosERP",
    description: "نظام ERP لإدارة سجلات الموظفين والمخزون وفواتير الشركة.",
  },
  NexussERP: {
    title: "NexussERP",
    description: "منصة ويب لتخطيط الإنتاج تساعد المصانع على جدولة مواعيد التصنيع ومتابعتها وتحسينها.",
  },
  "Cosmos Hotel Web Management System": {
    title: "نظام Cosmos لإدارة الفنادق",
    description: "تطبيق ويب لإدارة غرف الفندق وحجوزات النزلاء والغرف المتاحة.",
  },
  "Student Management System": {
    title: "نظام إدارة الطلاب",
    description: "تطبيق لتنظيم سجلات الطلاب والتسجيل والإدارة داخل المؤسسات التعليمية.",
  },
  "Google Data Analytics Case Study": {
    title: "دراسة حالة Google لتحليل البيانات",
    description: "دراسة تحليل بيانات باستخدام لغة R لاستخراج الاتجاهات والنتائج.",
  },
  Jarves: {
    title: "Jarves",
    description: "مساعد ذكاء اصطناعي يعمل بالأوامر الصوتية، يفتح البرامج وينفذ المهام على حاسوبك بصوتك فقط.",
  },
};

// Fixed interface labels that are not part of the editable settings.
export const uiStrings = {
  ar: {
    toggleMenu: "فتح القائمة",
    videoDemo: "فيديو توضيحي",
    video: "فيديو",
    gallery: "الصور",
    tryApp: "جرّب التطبيق",
    liveDemo: "معاينة حية",
    client: "العميل",
    result: "النتيجة",
    close: "إغلاق",
    previous: "السابق",
    next: "التالي",
    startsFrom: "يبدأ من",
    askPrice: "السعر حسب احتياجك",
    mostRequested: "نوصي بها",
    orderPackage: "اطلب عبر واتساب",
    packageMessage: "مرحباً، أريد الاستفسار عن:",
    whatsappMessage: "مرحباً، أريد أن أستفسر عن خدماتكم.",
    formIncomplete: "يرجى تعبئة الاسم والبريد الإلكتروني والرسالة.",
    formSuccess: "شكراً لك! تم إرسال رسالتك بنجاح.",
    formFailed: "تعذر إرسال الرسالة. حاول مرة أخرى أو راسلنا على واتساب.",
    sending: "جاري الإرسال...",
  },
  en: {
    toggleMenu: "Toggle menu",
    videoDemo: "Video Demo",
    video: "Video",
    gallery: "Gallery",
    tryApp: "Try Live App",
    liveDemo: "Live Demo",
    client: "Client",
    result: "Result",
    close: "Close",
    previous: "Previous",
    next: "Next",
    startsFrom: "Starts from",
    askPrice: "Priced to your needs",
    mostRequested: "Recommended",
    orderPackage: "Order on WhatsApp",
    packageMessage: "Hello, I would like to ask about:",
    whatsappMessage: "Hello, I would like to ask about your services.",
    formIncomplete: "Please fill in your name, email, and message.",
    formSuccess: "Thank you! Your message has been sent successfully.",
    formFailed: "Could not send your message. Please try again or reach us on WhatsApp.",
    sending: "Sending...",
  },
};
