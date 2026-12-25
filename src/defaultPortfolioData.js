import { defaultArabic, projectTranslations } from './arabicContent.js';

// Bump when shipped copy changes, and list the replaced values in legacyDefaults.
const CONTENT_VERSION = 2;

export const defaultSettings = {
  site: {
    pageTitle: "cosmos4tec | Business systems, websites, and apps",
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
    skills: "Services",
    packages: "Packages",
    projects: "Our Work",
    contact: "Contact",
  },
  hero: {
    badge: "SOFTWARE FOR BUSINESSES IN IRAQ",
    greeting: "We build the software",
    name: "your business needs",
    subtitle: "Management systems | Websites and apps | Digital menus | AI | Data analytics",
    description: "From a system that runs your factory or company, to a website, an app, or a digital menu for your restaurant, and AI tools that shorten daily work. We learn how you work first, then build what fits.",
    profileImage: "/rami.png",
    primaryBtnText: "Tell us about your project",
    primaryBtnLink: "#contact",
    secondaryBtnText: "See our work",
    secondaryBtnLink: "#projects",
  },
  about: {
    title: "About",
    highlight: "cosmos4tec",
    subtitle: "A software studio for companies, factories, restaurants, and hotels",
    paragraphs: [
      "cosmos4tec is a software studio that builds management systems, websites, and desktop applications, along with AI tools and data analytics.",
      "We have worked on systems for factories, hotels, money transfer, and education, and on digital menus for restaurants. If your business runs on paper or scattered files, message us and tell us how it works today.",
    ]
  },
  skills: {
    title: "What",
    highlight: "we do",
    subtitle: "A full range of software services. Pick what your business needs",
    items: [
      {
        id: "s1",
        title: "Management systems and ERP",
        icon: "cogs",
        desc: "Orders, inventory, staff, and invoicing for factories, companies, and hotels.",
      },
      {
        id: "s2",
        title: "Digital menus",
        icon: "mobile",
        desc: "A menu with photos and prices that opens by QR, in Arabic and English.",
      },
      {
        id: "s3",
        title: "Websites and apps",
        icon: "code",
        desc: "Web and desktop applications designed around the way you work.",
      },
      {
        id: "s4",
        title: "AI tools",
        icon: "robot",
        desc: "Smart assistants, voice commands, and automation for repetitive tasks.",
      },
      {
        id: "s5",
        title: "Data analytics",
        icon: "chart",
        desc: "Your business data turned into clear reports and charts that support decisions.",
      },
      {
        id: "s6",
        title: "System security",
        icon: "shield",
        desc: "Protecting your applications and data from vulnerabilities and unauthorized access.",
      }
    ],
  },
  projectsSection: {
    title: "Our",
    highlight: "Work",
    subtitle: "Management systems, applications, and digital menus we have built",
  },
  contact: {
    title: "Get In",
    highlight: "Touch",
    subtitle: "Tell us about your business and we will suggest the right solution",
    connectTitle: "Message us directly",
    connectDescription: "WhatsApp is the fastest way. Tell us what your business does and what you want to get done, or fill in the form and we will get back to you.",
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
    formSubjectPlaceholder: "A system, website, or digital menu",
    formMessageLabel: "Message",
    formMessagePlaceholder: "Hello, I would like to discuss a project...",
    formSubmitText: "Send Message",
    showEmail: false,
  },
  packages: {
    title: "Service",
    highlight: "packages",
    subtitle: "Pick the closest to what you need and message us on WhatsApp for details",
    items: [
      {
        id: "menu",
        name_ar: "منيو رقمي",
        name: "Digital menu",
        price: "",
        featured: false,
        features_ar: [
          "للمطاعم والكافيهات والفنادق",
          "أقسام وأطباق بالصور والأسعار",
          "عربي وإنجليزي",
          "رمز QR جاهز للطباعة",
        ],
        features: [
          "For restaurants, cafés, and hotels",
          "Sections and dishes with photos and prices",
          "Arabic and English",
          "Print-ready QR code",
        ]
      },
      {
        id: "system",
        name_ar: "نظام إدارة",
        name: "Management system",
        price: "",
        featured: false,
        features_ar: [
          "للمصانع والشركات والفنادق",
          "طلبات ومخزون وموظفون وفواتير",
          "نسخة ويب أو سطح مكتب",
          "مصمم حسب خطوات عملك",
        ],
        features: [
          "For factories, companies, and hotels",
          "Orders, inventory, staff, and invoicing",
          "Web or desktop version",
          "Designed around your workflow",
        ]
      },
      {
        id: "custom",
        name_ar: "مشروع مخصص",
        name: "Custom project",
        price: "",
        featured: false,
        features_ar: [
          "موقع أو تطبيق حسب فكرتك",
          "أدوات ذكاء اصطناعي وأتمتة",
          "تحليل بيانات وتقارير",
          "أمن الأنظمة والتطبيقات",
        ],
        features: [
          "A website or app built from your idea",
          "AI tools and automation",
          "Data analytics and reports",
          "System and application security",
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
