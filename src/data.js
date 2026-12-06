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
      title: 'Projects on GitHub.',
      subtitle: 'Backend systems and web applications from my public repositories.',
      updated: 'Updated',
      more: 'More backend work',
      early: 'Early front-end repositories',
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
      title: 'مشاريعي على GitHub.',
      subtitle: 'أنظمة Backend وتطبيقات ويب من مستودعاتي العامة.',
      updated: 'آخر تحديث',
      more: 'أعمال Backend أخرى',
      early: 'مستودعات Front-end سابقة',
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
  publicRepos: 14,
};

export const skillGroups = [
  { title: { en: 'Backend', ar: 'Backend' }, icon: 'Server', items: ['C#', 'ASP.NET Core MVC', 'ASP.NET Core Web API', 'REST APIs', 'LINQ', 'OOP'] },
  { title: { en: 'Data', ar: 'قواعد البيانات' }, icon: 'Database', items: ['Entity Framework', 'SQL Server'] },
  { title: { en: 'Security', ar: 'الحماية' }, icon: 'ShieldCheck', items: ['Identity', 'JWT'] },
  { title: { en: 'Tools & Web', ar: 'أدوات وويب' }, icon: 'Wrench', items: ['Git & GitHub', 'HTML & CSS & JS'] },
];

const repo = (name) => `https://github.com/Omar-Hassani/${name}`;

// Featured: public GitHub repositories with descriptions.
export const githubProjects = [
  {
    name: 'CarSellingAndRental',
    title: { en: 'Car Selling & Rental', ar: 'منصة بيع وتأجير السيارات' },
    description: {
      en: 'Car selling & rental web app built with ASP.NET Core MVC (.NET 9), EF Core, SQLite and Bootstrap 5 — ready-to-run demo data included.',
      ar: 'تطبيق ويب لبيع وتأجير السيارات مبني بـ ASP.NET Core MVC (‎.NET 9‎) وEF Core وSQLite وBootstrap 5، مع بيانات تجريبية جاهزة للتشغيل.',
    },
    tags: ['ASP.NET Core MVC', '.NET 9', 'EF Core', 'SQLite', 'Bootstrap 5'],
    language: 'C#',
    updated: '2026-11',
  },
  {
    name: 'HomeServices',
    title: { en: 'Home Services Platform', ar: 'منصة الخدمات المنزلية' },
    description: {
      en: 'A modern Arabic platform connecting customers with trusted home service professionals for repairs, maintenance, cleaning, and more.',
      ar: 'منصة عربية حديثة تربط العملاء بمقدّمي خدمات منزلية موثوقين للإصلاح والصيانة والتنظيف وغيرها.',
    },
    tags: ['ASP.NET Core', 'Arabic UI', 'Booking'],
    language: 'C#',
    updated: '2026-10',
  },
  {
    name: 'AutoHub.API',
    title: { en: 'AutoHub API', ar: 'AutoHub API' },
    description: {
      en: 'Production-ready .NET 8 Web API for automotive dealership management: Identity with JWT, role-based access (Admin/Dealer/Customer), dynamic query filtering, image management, Unit of Work and AutoMapper.',
      ar: 'Web API جاهز للإنتاج بـ ‎.NET 8‎ لإدارة معارض السيارات: Identity مع JWT، صلاحيات حسب الدور (مدير/تاجر/عميل)، فلترة ديناميكية للاستعلامات، إدارة الصور، Unit of Work وAutoMapper.',
    },
    tags: ['.NET 8', 'Web API', 'JWT', 'RBAC', 'AutoMapper'],
    language: 'C#',
    updated: '2026-09',
  },
  {
    name: 'LogiChain',
    title: { en: 'LogiChain', ar: 'LogiChain' },
    description: {
      en: 'Logistics & shipment management web app with real-time vehicle telemetry tracking using SignalR, automated SMTP notifications, and driver/client management portals.',
      ar: 'تطبيق ويب لإدارة الخدمات اللوجستية والشحنات مع تتبّع لحظي للمركبات باستخدام SignalR، وإشعارات بريد تلقائية عبر SMTP، وبوابات لإدارة السائقين والعملاء.',
    },
    tags: ['.NET', 'SignalR', 'SMTP', 'Real-time'],
    language: 'C#',
    updated: '2026-09',
  },
  {
    name: 'MedCareCore',
    title: { en: 'MedCareCore', ar: 'MedCareCore' },
    description: {
      en: 'Clinical examination & medical records application with asynchronous background processing for automated notifications and secure encrypted file uploads.',
      ar: 'تطبيق للفحوصات السريرية والسجلات الطبية مع معالجة غير متزامنة في الخلفية للإشعارات التلقائية، ورفع ملفات آمن ومشفّر.',
    },
    tags: ['.NET Core', 'EF Core', 'SQL Server', 'Background jobs'],
    language: 'C#',
    updated: '2026-06',
  },
  {
    name: 'E-Commerce',
    title: { en: 'E-Commerce Platform', ar: 'منصة تجارة إلكترونية' },
    description: {
      en: 'E-commerce platform built with .NET Core MVC, SQL Server and EF Core, using the Repository and Unit of Work patterns for data persistence.',
      ar: `منصة تجارة إلكترونية مبنية بـ ${NET} Core MVC وSQL Server وEF Core، باستخدام نمطَي Repository وUnit of Work لإدارة البيانات.`,
    },
    tags: ['.NET Core MVC', 'SQL Server', 'Repository', 'Unit of Work'],
    language: 'C#',
    updated: '2026-06',
  },
  {
    name: 'WaterTreatmentSystem',
    title: { en: 'Water Treatment System', ar: 'نظام إدارة محطات معالجة المياه' },
    description: {
      en: 'Industrial management platform for RO & UF water plants, featuring real-time analytics, ISO 9001 compliance, and dual-currency budgeting.',
      ar: 'منصة إدارة صناعية لمحطات معالجة المياه (RO وUF)، تتضمن تحليلات لحظية، والتوافق مع ISO 9001، وإعداد ميزانيات بعملتين.',
    },
    tags: ['ASP.NET Core MVC', 'Entity Framework', 'ISO 9001'],
    language: 'HTML',
    updated: '2026-06',
  },
  {
    name: 'RepositoryPattrenProject',
    title: { en: 'Repository Pattern API', ar: 'تطبيق Repository Pattern' },
    description: {
      en: 'A project explaining the Repository Pattern and how to apply it in an ASP.NET Core API.',
      ar: 'مشروع يشرح نمط Repository وكيفية تطبيقه في ASP.NET Core API.',
    },
    tags: ['Web API', 'Repository Pattern'],
    language: 'C#',
    updated: '2026-04',
  },
].map((p) => ({ ...p, url: repo(p.name) }));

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
  {
    title: { en: 'Shared Housing Real Estate API', ar: 'API لمنصة السكن المشترك والعقارات' },
    description: {
      en: 'Backend API for a shared housing and real estate platform: property listings, room rentals, authentication, booking management and role-based access control.',
      ar: 'واجهة Backend لمنصة سكن مشترك وعقارات: عرض العقارات، تأجير الغرف، المصادقة، إدارة الحجوزات، والتحكم بالصلاحيات حسب الدور.',
    },
    tags: ['ASP.NET Core Web API', 'EF', 'SQL Server', 'JWT', 'Identity'],
  },
  {
    title: { en: 'Gym & Fitness Management API', ar: 'API لإدارة النوادي الرياضية' },
    description: {
      en: 'Contributed to scalable backend APIs for a gym platform: workout programs, muscle-building plans, memberships, trainer scheduling and progress tracking.',
      ar: 'شاركت في بناء واجهات Backend قابلة للتوسع لمنصة نادٍ رياضي: برامج التمارين، خطط بناء العضلات، الاشتراكات، جدولة المدربين، وتتبّع تقدّم المستخدمين.',
    },
    tags: ['ASP.NET Core Web API', 'EF', 'SQL Server', 'JWT', 'Identity'],
  },
];

// Early front-end repositories.
export const earlyRepos = [
  { name: 'portfolio', language: 'JavaScript', url: 'https://omar-hassani-portfolio.netlify.app/' },
  { name: 'dream_nest-main-frontend', language: 'JavaScript' },
  { name: 'MangmentHosbital', language: 'JavaScript' },
  { name: 'Invoice', language: 'JavaScript' },
  { name: 'login_Register', language: 'CSS' },
  { name: 'Profile', language: 'HTML' },
].map((r) => ({ ...r, url: r.url || repo(r.name) }));
