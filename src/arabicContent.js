// Arabic copy for every translatable field of the site settings.
// A key listed here is stored per language; any key that is not listed (images,
// links, phone, colors...) is shared between Arabic and English.
export const defaultArabic = {
  site: {
    pageTitle: "cosmos4tec | منيو رقمي للمطاعم والكافيهات",
    footerText: "cosmos4tec. جميع الحقوق محفوظة.",
  },
  navbar: {
    home: "الرئيسية",
    about: "من نحن",
    skills: "الحل",
    packages: "الباقات",
    projects: "أعمالنا",
    contact: "تواصل معنا",
  },
  hero: {
    badge: "للمطاعم والكافيهات في العراق",
    greeting: "منيو رقمي",
    name: "يفتحه زبونك بمسح QR",
    subtitle: "عربي، كردي، وإنجليزي في منيو واحد",
    description:
      "نصمم لمطعمك منيو إلكتروني بالصور والأسعار، يفتح مباشرة على موبايل الزبون بدون تحميل تطبيق. وعندما يتغير السعر، يتغير في المنيو بدون إعادة طباعة.",
    primaryBtnText: "اطلب المنيو لمطعمك",
    secondaryBtnText: "شاهد أعمالنا",
  },
  about: {
    title: "من",
    highlight: "نحن",
    subtitle: "فريق برمجة يركز على المطاعم والكافيهات",
    paragraphs: [
      "cosmos4tec استوديو برمجيات، تركيزنا الأول هو المنيو الرقمي للمطاعم والكافيهات والفنادق: تصميم واضح، يعمل بلغة زبونك، وسهل التحديث.",
      "ونبني أيضاً أنظمة إدارة مخصصة للمصانع والشركات، مثل إدارة الطلبات والمخزون والفواتير. إذا كان عملك يحتاج نظاماً خاصاً، راسلنا واشرح لنا ما تحتاجه.",
    ],
  },
  skills: {
    title: "ماذا يقدم",
    highlight: "المنيو الرقمي",
    subtitle: "كل ما يحتاجه مطعمك لعرض أطباقه بشكل واضح على موبايل الزبون",
    items: [
      { id: "s1", title: "يفتح بمسح QR", icon: "mobile", desc: "الزبون يمسح الرمز على الطاولة فيفتح المنيو في المتصفح، بدون تحميل تطبيق." },
      { id: "s2", title: "عربي وكردي وإنجليزي", icon: "globe", desc: "يختار الزبون لغته، ويظهر المنيو بالاتجاه الصحيح لكل لغة." },
      { id: "s3", title: "أسعار محدّثة دائماً", icon: "rocket", desc: "تغيير سعر أو إضافة طبق لا يحتاج إلى إعادة طباعة المنيو." },
      { id: "s4", title: "تصميم بهوية مطعمك", icon: "palette", desc: "ألوانك وشعارك وصور أطباقك، مرتبة حسب الأقسام." },
    ],
  },
  packages: {
    title: "باقات",
    highlight: "المنيو الرقمي",
    subtitle: "اختر الباقة الأقرب لمطعمك، وراسلنا على واتساب للتفاصيل",
  },
  projectsSection: {
    title: "من",
    highlight: "أعمالنا",
    subtitle: "منيوهات رقمية وأنظمة إدارة قمنا ببنائها",
  },
  testimonials: {
    title: "آراء",
    highlight: "عملائنا",
    subtitle: "ماذا يقول أصحاب الأعمال الذين عملنا معهم",
  },
  contact: {
    title: "تواصل",
    highlight: "معنا",
    subtitle: "أخبرنا عن مطعمك، ونرد عليك بالباقة المناسبة",
    connectTitle: "راسلنا مباشرة",
    connectDescription: "أسرع طريقة هي واتساب. أرسل اسم المطعم وصورة المنيو الحالي، أو املأ النموذج وسنعود إليك.",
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
    formSubjectPlaceholder: "منيو رقمي لمطعمي",
    formMessageLabel: "الرسالة",
    formMessagePlaceholder: "مرحباً، أريد منيو رقمي لمطعمي...",
    formSubmitText: "إرسال الرسالة",
  },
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
    mostRequested: "الأنسب لأغلب المطاعم",
    orderPackage: "اطلب عبر واتساب",
    packageMessage: "مرحباً، أريد الاستفسار عن باقة:",
    whatsappMessage: "مرحباً، أريد منيو رقمي لمطعمي.",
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
    mostRequested: "Best fit for most restaurants",
    orderPackage: "Order on WhatsApp",
    packageMessage: "Hello, I would like to ask about the package:",
    whatsappMessage: "Hello, I would like a digital menu for my restaurant.",
    formIncomplete: "Please fill in your name, email, and message.",
    formSuccess: "Thank you! Your message has been sent successfully.",
    formFailed: "Could not send your message. Please try again or reach us on WhatsApp.",
    sending: "Sending...",
  },
};
