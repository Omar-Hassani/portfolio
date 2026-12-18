// Profile content, bilingual ({ en, ar }). Technology names stay in English.
// GitHub project data taken from github.com/Omar-Hassani (public repositories).
// ‎ (left-to-right mark) keeps ".NET" rendered correctly inside Arabic text.

const NET = '‎.NET‎';

export const ui = {
  en: {
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', contact: 'Contact' },
    langButton: 'ع',
    langLabel: 'التبديل إلى العربية',
    themeLabel: 'Toggle theme',
    menuLabel: 'Menu',
    viewProjects: 'View projects',
    downloadCv: 'Download CV',
    githubProfile: 'GitHub Profile',
    linkedinProfile: 'LinkedIn Profile',
    whatsapp: 'Chat on WhatsApp',
    whatsappGreeting: 'Hello Omar, I came across your portfolio and would like to get in touch.',
    publicRepos: 'Public repositories',
    remote: 'Remote friendly',
    about: { eyebrow: 'About', title: 'Building the systems behind the screen.' },
    skills: {
      eyebrow: 'Tech stack',
      title: 'Tools I work with.',
      subtitle: 'Technologies and tools I use to design, build, and secure backend systems.',
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'Featured projects.',
      subtitle: 'Eight production-style systems from my GitHub — from real-estate marketplaces to REST APIs. Open any project for the full case study.',
      updated: 'Updated',
      more: 'More backend work',
      early: 'Other repositories',
      details: 'View details',
      code: 'Source code',
      overview: 'Overview',
      features: 'Key features',
      architecture: 'Architecture',
      stack: 'Tech stack',
      roles: 'Built for',
      screenshots: 'Screenshots',
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image',
      noShots: 'Illustration — no screenshots in this repository yet.',
    },
    contact: {
      eyebrow: 'Contact',
      titleA: 'Let’s work',
      titleB: 'together',
      text: 'Open for backend development opportunities, freelance projects, and collaboration.',
    },
    footer: '.NET Backend Developer',
  },
  ar: {
    nav: { about: 'نبذة', skills: 'المهارات', projects: 'المشاريع', contact: 'تواصل' },
    langButton: 'EN',
    langLabel: 'Switch to English',
    themeLabel: 'تبديل المظهر',
    menuLabel: 'القائمة',
    viewProjects: 'استعرض المشاريع',
    downloadCv: 'تحميل السيرة الذاتية',
    githubProfile: 'حسابي على GitHub',
    linkedinProfile: 'حسابي على LinkedIn',
    whatsapp: 'تواصل عبر واتساب',
    whatsappGreeting: 'مرحباً عمر، اطلعت على موقعك الشخصي وأودّ التواصل معك.',
    publicRepos: 'مستودع عام',
    remote: 'متاح للعمل عن بُعد',
    about: { eyebrow: 'نبذة', title: 'أبني الأنظمة التي تعمل خلف الشاشة.' },
    skills: {
      eyebrow: 'التقنيات',
      title: 'الأدوات التي أعمل بها.',
      subtitle: 'التقنيات والأدوات التي أستخدمها لتصميم أنظمة الـ Backend وبنائها وتأمينها.',
    },
    projects: {
      eyebrow: 'أعمال مختارة',
      title: 'مشاريع مختارة.',
      subtitle: 'ثمانية أنظمة متكاملة من حسابي على GitHub، من منصات العقارات إلى REST APIs. افتح أي مشروع لقراءة تفاصيله كاملة.',
      updated: 'آخر تحديث',
      more: 'أعمال Backend أخرى',
      early: 'مستودعات أخرى',
      details: 'عرض التفاصيل',
      code: 'الكود المصدري',
      overview: 'نظرة عامة',
      features: 'أبرز الميزات',
      architecture: 'البنية المعمارية',
      stack: 'التقنيات المستخدمة',
      roles: 'المستخدمون',
      screenshots: 'صور من المشروع',
      close: 'إغلاق',
      prev: 'الصورة السابقة',
      next: 'الصورة التالية',
      noShots: 'صورة توضيحية — لا توجد لقطات شاشة في هذا المستودع بعد.',
    },
    contact: {
      eyebrow: 'تواصل',
      titleA: 'لنعمل',
      titleB: 'معاً',
      text: 'متاح لفرص تطوير الـ Backend، والمشاريع الحرة، والتعاون.',
    },
    footer: `مطوّر Backend بتقنيات ${NET}`,
  },
};

export const profile = {
  name: { en: 'Omar Hassani', ar: 'عمر حساني' },
  initials: 'OH',
  role: { en: 'Junior .NET Backend Developer', ar: `مطوّر Backend بتقنيات ${NET} (Junior)` },
  location: { en: 'Hama, Syria', ar: 'حماة، سوريا' },
  status: { en: 'Freelance · Open to work', ar: 'عمل حر · متاح للعمل' },
  github: 'https://github.com/Omar-Hassani',
  linkedin: 'https://www.linkedin.com/in/omar-hassany-261628289',
  whatsapp: '963962525809', // +963 962 525 809, digits only for wa.me
  cv: '/Omar-Hassani-CV.pdf',
  intro: {
    en: '.NET Backend Developer with experience building scalable web APIs and enterprise-grade applications using ASP.NET Core, Entity Framework, SQL Server, and modern software architecture principles.',
    ar: `مطوّر Backend بتقنيات ${NET}، أمتلك خبرة في بناء Web APIs قابلة للتوسع وتطبيقات احترافية باستخدام ASP.NET Core وEntity Framework وSQL Server ومبادئ هندسة البرمجيات الحديثة.`,
  },
  // Shown side by side in the About section, in both languages.
  aboutEn:
    'Passionate backend developer specialized in building secure, scalable, and high-performance backend systems using modern .NET technologies.',
  aboutAr: `مطور Backend متخصص في تقنيات ${NET}، أمتلك خبرة في بناء Web APIs وتطوير تطبيقات احترافية باستخدام ASP.NET Core وEntity Framework وSQL Server، مع التركيز على بناء أنظمة قابلة للتوسع واتباع مبادئ Clean Code وSoftware Architecture الحديثة.`,
  publicRepos: 16,
};

export const skillGroups = [
  { title: { en: 'Backend', ar: 'Backend' }, icon: 'Server', items: ['C#', 'ASP.NET Core MVC', 'ASP.NET Core Web API', 'REST APIs', 'LINQ', 'OOP'] },
  { title: { en: 'Data', ar: 'قواعد البيانات' }, icon: 'Database', items: ['Entity Framework', 'SQL Server'] },
  { title: { en: 'Security', ar: 'الحماية' }, icon: 'ShieldCheck', items: ['Identity', 'JWT'] },
  { title: { en: 'Tools & Web', ar: 'أدوات وويب' }, icon: 'Wrench', items: ['Git & GitHub', 'HTML & CSS & JS'] },
];

// Other backend work (no public repository).
export const otherProjects = [
  {
    title: { en: 'Enterprise API System', ar: 'نظام API للمؤسسات' },
    description: {
      en: 'Scalable ASP.NET Core Web API project with clean architecture and JWT authentication.',
      ar: 'مشروع ASP.NET Core Web API قابل للتوسع مبني وفق Clean Architecture مع مصادقة JWT.',
    },
    tags: ['ASP.NET Core', 'SQL Server', 'Entity Framework'],
  },
  {
    title: { en: 'Task Management System', ar: 'نظام إدارة المهام' },
    description: {
      en: 'RESTful API for task management with authentication and role-based authorization.',
      ar: 'RESTful API لإدارة المهام مع المصادقة والصلاحيات حسب الدور.',
    },
    tags: ['Web API', 'Entity Framework', 'JWT'],
  },
];
