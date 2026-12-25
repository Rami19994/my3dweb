import { defaultArabic, projectTranslations } from './arabicContent.js';

// Bump when shipped copy changes, and list the replaced values in legacyDefaults.
const CONTENT_VERSION = 2;

export const defaultSettings = {
  site: {
    pageTitle: "cosmos4tec | Digital menus for restaurants and cafés",
    brandPrimary: "cosmos",
    brandHighlight: "4tec",
    logoUrl: "",
    footerText: "cosmos4tec. All rights reserved.",
    accentPrimary: "#00f0ff",
    accentSecondary: "#7000ff",
    show3DBackground: true,
    defaultLanguage: "ar",
  },
  navbar: {
    home: "Home",
    about: "About",
    skills: "Solution",
    packages: "Packages",
    projects: "Our Work",
    contact: "Contact",
  },
  hero: {
    badge: "FOR RESTAURANTS AND CAFÉS IN IRAQ",
    greeting: "A digital menu",
    name: "your guests open by QR",
    subtitle: "Arabic, Kurdish, and English in one menu",
    description: "We design an online menu with your photos and prices. It opens on your guest's phone with no app to download, and when a price changes, the menu changes without reprinting.",
    profileImage: "/rami.png",
    primaryBtnText: "Get a menu for your restaurant",
    primaryBtnLink: "#contact",
    secondaryBtnText: "See our work",
    secondaryBtnLink: "#projects",
  },
  about: {
    title: "About",
    highlight: "cosmos4tec",
    subtitle: "A software team focused on restaurants and cafés",
    paragraphs: [
      "cosmos4tec is a software studio whose main focus is digital menus for restaurants, cafés, and hotels: clear design, in your guest's language, and easy to update.",
      "We also build custom management systems for factories and companies, covering orders, inventory, and invoicing. If your business needs its own system, message us and tell us what you need.",
    ]
  },
  skills: {
    title: "What the",
    highlight: "digital menu gives you",
    subtitle: "Everything your restaurant needs to show its dishes clearly on a guest's phone",
    items: [
      {
        id: "s1",
        title: "Opens by QR",
        icon: "mobile",
        desc: "Guests scan the code on the table and the menu opens in the browser, with no app to download.",
      },
      {
        id: "s2",
        title: "Arabic, Kurdish, English",
        icon: "globe",
        desc: "Guests pick their language and the menu follows the right reading direction.",
      },
      {
        id: "s3",
        title: "Prices always up to date",
        icon: "rocket",
        desc: "Changing a price or adding a dish needs no reprinting.",
      },
      {
        id: "s4",
        title: "Designed around your brand",
        icon: "palette",
        desc: "Your colors, logo, and dish photos, organized by section.",
      }
    ],
  },
  projectsSection: {
    title: "Our",
    highlight: "Work",
    subtitle: "Digital menus and management systems we have built",
  },
  contact: {
    title: "Get In",
    highlight: "Touch",
    subtitle: "Tell us about your restaurant and we will suggest the right package",
    connectTitle: "Message us directly",
    connectDescription: "WhatsApp is the fastest way. Send your restaurant name and a photo of your current menu, or fill in the form and we will get back to you.",
    emailLabel: "Email",
    email: "contact@cosmos4tec.com",
    phoneLabel: "WhatsApp",
    phone: "+9647512488197",
    locationLabel: "Location",
    location: "",
    socialsTitle: "Social Profiles",
    socials: [
      {
        id: "soc1",
        platform: "linkedin",
        link: "https://www.linkedin.com/in/rami-rkab-7a55681a7/",
      },
      {
        id: "soc2",
        platform: "github",
        link: "https://github.com/Rami19994",
      },
      {
        id: "soc3",
        platform: "whatsapp",
        link: "https://wa.me/9647512488197",
      }
    ],
    formNameLabel: "Name",
    formNamePlaceholder: "John Doe",
    formEmailLabel: "Email",
    formEmailPlaceholder: "john@example.com",
    formSubjectLabel: "Subject",
    formSubjectPlaceholder: "Digital menu for my restaurant",
    formMessageLabel: "Message",
    formMessagePlaceholder: "Hello, I would like a digital menu for my restaurant...",
    formSubmitText: "Send Message",
    showEmail: false,
  },
  packages: {
    title: "Digital menu",
    highlight: "packages",
    subtitle: "Pick the package closest to your restaurant and message us on WhatsApp for details",
    items: [
      {
        id: "basic",
        name_ar: "الأساسية",
        name: "Basic",
        price: "",
        featured: false,
        features_ar: [
          "منيو رقمي بلغة واحدة",
          "أقسام وأطباق وأسعار",
          "رمز QR جاهز للطباعة",
        ],
        features: [
          "Digital menu in one language",
          "Sections, dishes, and prices",
          "Print-ready QR code",
        ]
      },
      {
        id: "pro",
        name_ar: "الاحترافية",
        name: "Professional",
        price: "",
        featured: true,
        features_ar: [
          "كل ما في الباقة الأساسية",
          "ثلاث لغات: عربي وكردي وإنجليزي",
          "صور للأطباق وتصميم بهوية مطعمك",
        ],
        features: [
          "Everything in Basic",
          "Three languages: Arabic, Kurdish, English",
          "Dish photos and design in your brand",
        ]
      },
      {
        id: "full",
        name_ar: "المتكاملة",
        name: "Complete",
        price: "",
        featured: false,
        features_ar: [
          "كل ما في الباقة الاحترافية",
          "لوحة تحكم لتعديل الأطباق والأسعار بنفسك",
          "مناسبة للفنادق والمطاعم متعددة الفروع",
        ],
        features: [
          "Everything in Professional",
          "Admin panel to edit dishes and prices yourself",
          "Suited to hotels and multi-branch restaurants",
        ]
      },
    ]
  },
  testimonials: {
    title: "What our",
    highlight: "clients say",
    subtitle: "From the business owners we have worked with",
    items: [],
  }
};

// Version 1 copy. The database was seeded with it, so a saved value that still
// equals it was never edited by the admin and should follow the new defaults.
const legacyDefaults = {
  site: {
    pageTitle: "cosmos4tec",
  },
  navbar: {
    skills: "Skills",
    projects: "Projects",
  },
  hero: {
    badge: "WELCOME TO COSMOS4TEC",
    greeting: "Welcome to",
    name: "cosmos4tec",
    subtitle: "Software Development | Desktop Applications | Data Analytics | Cyber Security | AI Engineering",
    description: "We build elegant, high-performance software solutions. From intelligent AI tools and robust desktop applications to insightful data analytics and secure enterprise systems.",
    primaryBtnText: "Let's Talk",
    secondaryBtnText: "View Work",
  },
  about: {
    subtitle: "Passionate about building the future of software",
    paragraphs: [
      "cosmos4tec is a forward-thinking technology studio specializing in building scalable software solutions, intelligent AI-powered tools, and robust data-driven systems. With a strong foundation in modern programming and a keen eye for cyber security, we design systems that are not only functional but also secure and future-proof.",
      "Whether crafting a sophisticated desktop or web application from the ground up or implementing complex AI models to solve real-world business problems, our approach is analytical, creative, and detail-oriented. We believe that elegant engineering and a premium user experience go hand-in-hand.",
    ]
  },
  skills: {
    title: "Our",
    highlight: "Expertise",
    subtitle: "A multi-disciplinary approach to solving complex problems",
    items: [
      {
        id: "s1",
        title: "Programming",
        icon: "code",
        desc: "Building scalable architectures using modern languages.",
      },
      {
        id: "s2",
        title: "Desktop Apps",
        icon: "desktop",
        desc: "Developing cross-platform, high-performance desktop software.",
      },
      {
        id: "s3",
        title: "Data Analytics",
        icon: "chart",
        desc: "Transforming raw data into actionable insights and visualizations.",
      },
      {
        id: "s4",
        title: "Cyber Security",
        icon: "shield",
        desc: "Securing applications and infrastructures against vulnerabilities.",
      },
      {
        id: "s5",
        title: "AI Engineering",
        icon: "brain",
        desc: "Designing and deploying intelligent models and neural networks.",
      },
      {
        id: "s6",
        title: "AI Tools",
        icon: "robot",
        desc: "Creating automated AI solutions and generative AI applications.",
      }
    ],
  },
  projectsSection: {
    title: "Featured",
    highlight: "Projects",
    subtitle: "A selection of our best work across various domains",
  },
  contact: {
    subtitle: "Have a project in mind? Let's build something amazing together.",
    connectTitle: "Let's Connect",
    connectDescription: "We're currently available for new projects and opportunities. Whether you have a question, a project proposal, or want to build a custom system, reach out and we'll get back to you promptly!",
    formSubjectPlaceholder: "Project Inquiry",
    formMessagePlaceholder: "Hello cosmos4tec, I would like to discuss...",
  }
};

export const defaultProjects = [
  {
    title: "Restaurant Digital Menu",
    description: "Interactive digital menu for restaurants showcasing food categories, featured dishes, and live pricing.",
    image: "/sarin.png",
    gallery: ["/new3.png"],
    video: "",
    videos: [],
    tags: ["HTML", "CSS", "JavaScript"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 1,
    visible: true,
  },
  {
    title: "Cardboard Factory Management System",
    description: "Comprehensive desktop management system for cardboard manufacturing operations, orders, and workflow tracking.",
    image: "/new4.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["Python", "Tkinter", "CustomTkinter", "MySQL"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 2,
    visible: true,
  },
  {
    title: "Cosmos Transfer Money Management System",
    description: "Financial transfer management platform featuring 3D data visualization to monitor money flow, prevent fraud, handle corporate-to-customer transfers, and process online payments.",
    image: "/new.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["PostgreSQL", "C#", ".NET Core", "XAML", "WPF"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 3,
    visible: true,
  },
  {
    title: "CosmosERP",
    description: "Enterprise Resource Planning system built to manage employee records, inventory control, and company invoicing.",
    image: "/new2.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["Python", "CustomTkinter", "SQLite"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 4,
    visible: true,
  },
  {
    title: "NexussERP",
    description: "Production planning ERP web platform enabling factories to schedule, track, and optimize product manufacturing timelines.",
    image: "/web.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["TypeScript", "React", "Express.js", "MongoDB"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 5,
    visible: true,
  },
  {
    title: "Cosmos Hotel Web Management System",
    description: "Modern web application for managing hotel rooms, guest bookings, availability, and reservations.",
    image: "/new1.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["HTML", "CSS", "JavaScript", "React"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 6,
    visible: true,
  },
  {
    title: "Student Management System",
    description: "Academic management application for organizing student records, enrollment, and institutional administration.",
    image: "/new5.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["Python", "CustomTkinter", "MySQL"],
    demo: "",
    github: "",
    iframe: "",
    sort_order: 7,
    visible: true,
  },
  {
    title: "Google Data Analytics Case Study",
    description: "In-depth data analysis case study uncovering trends and actionable insights using R.",
    image: "/new6.png",
    gallery: [],
    video: "",
    videos: [],
    tags: ["R", "Data Analysis"],
    demo: "https://www.kaggle.com/code/ramirkab/google-case-stuy-2/edit",
    github: "",
    iframe: "",
    sort_order: 8,
    visible: true,
  },
];

function canonical(value) {
  if (Array.isArray(value)) return `[${value.map(canonical).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((k) => `${k}:${canonical(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function dropLegacyDefaults(saved) {
  if (Number(saved.contentVersion) >= CONTENT_VERSION) return saved;
  const next = { ...saved };
  for (const [section, fields] of Object.entries(legacyDefaults)) {
    if (!next[section]) continue;
    next[section] = Object.fromEntries(
      Object.entries(next[section]).filter(([key, value]) => !(key in fields) || canonical(value) !== canonical(fields[key]))
    );
  }
  return next;
}

export function mergeWithDefaults(rawSaved) {
  const saved = dropLegacyDefaults(rawSaved || {});
  const merged = { contentVersion: CONTENT_VERSION, ar: {} };

  for (const [section, defaults] of Object.entries(defaultSettings)) {
    merged[section] = { ...defaults, ...(saved[section] || {}) };
  }
  for (const [section, defaults] of Object.entries(defaultArabic)) {
    merged.ar[section] = { ...defaults, ...(saved.ar?.[section] || {}) };
  }

  const keepArray = (target, key, fallback) => {
    if (!Array.isArray(target[key])) target[key] = fallback;
  };
  keepArray(merged.about, 'paragraphs', defaultSettings.about.paragraphs);
  keepArray(merged.skills, 'items', defaultSettings.skills.items);
  keepArray(merged.packages, 'items', defaultSettings.packages.items);
  keepArray(merged.testimonials, 'items', []);
  keepArray(merged.contact, 'socials', defaultSettings.contact.socials);
  keepArray(merged.ar.about, 'paragraphs', defaultArabic.about.paragraphs);
  keepArray(merged.ar.skills, 'items', defaultArabic.skills.items);

  return merged;
}

export function isArabicField(section, key) {
  return key in (defaultArabic[section] || {});
}

export function localizeSettings(settings, lang) {
  if (lang !== 'ar') return settings;
  const localized = { ...settings };
  for (const [section, fields] of Object.entries(settings.ar || defaultArabic)) {
    localized[section] = { ...settings[section], ...fields };
  }
  return localized;
}

export function localizeProject(project, lang) {
  if (lang !== 'ar') return project;
  const fallback = projectTranslations[project.title] || {};
  return {
    ...project,
    title: project.title_ar || fallback.title || project.title,
    description: project.description_ar || fallback.description || project.description,
    client: project.client_ar || project.client,
    result: project.result_ar || project.result,
  };
}
