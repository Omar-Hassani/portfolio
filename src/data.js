// Profile content. GitHub project data taken from github.com/Omar-Hassani (public repositories).

export const profile = {
  name: 'Omar Hassani',
  initials: 'OH',
  role: 'Junior .NET Backend Developer',
  location: 'Hama, Syria',
  status: 'Freelance · Open to work',
  github: 'https://github.com/Omar-Hassani',
  linkedin: 'https://www.linkedin.com/in/omar-hassany-261628289',
  cv: '/Omar-Hassani-CV.pdf',
  intro:
    '.NET Backend Developer with experience building scalable web APIs and enterprise-grade applications using ASP.NET Core, Entity Framework, SQL Server, and modern software architecture principles.',
  about:
    'Passionate backend developer specialized in building secure, scalable, and high-performance backend systems using modern .NET technologies.',
  aboutAr:
    'مطور Backend متخصص في تقنيات ‎.NET‎، أمتلك خبرة في بناء Web APIs وتطوير تطبيقات احترافية باستخدام ASP.NET Core وEntity Framework وSQL Server، مع التركيز على بناء أنظمة قابلة للتوسع واتباع مبادئ Clean Code وSoftware Architecture الحديثة.',
  publicRepos: 14,
};

export const skillGroups = [
  { title: 'Backend', icon: 'Server', items: ['C#', 'ASP.NET Core MVC', 'ASP.NET Core Web API', 'REST APIs', 'LINQ', 'OOP'] },
  { title: 'Data', icon: 'Database', items: ['Entity Framework', 'SQL Server'] },
  { title: 'Security', icon: 'ShieldCheck', items: ['Identity', 'JWT'] },
  { title: 'Tools & Web', icon: 'Wrench', items: ['Git & GitHub', 'HTML & CSS & JS'] },
];

const repo = (name) => `https://github.com/Omar-Hassani/${name}`;

// Featured: public GitHub repositories with descriptions.
export const githubProjects = [
  {
    name: 'CarSellingAndRental',
    title: 'Car Selling & Rental',
    description:
      'Car selling & rental web app built with ASP.NET Core MVC (.NET 9), EF Core, SQLite and Bootstrap 5 — ready-to-run demo data included.',
    tags: ['ASP.NET Core MVC', '.NET 9', 'EF Core', 'SQLite', 'Bootstrap 5'],
    language: 'C#',
    updated: '2026-11',
  },
  {
    name: 'HomeServices',
    title: 'Home Services Platform',
    description:
      'A modern Arabic platform connecting customers with trusted home service professionals for repairs, maintenance, cleaning, and more.',
    tags: ['ASP.NET Core', 'Arabic UI', 'Booking'],
    language: 'C#',
    updated: '2026-10',
  },
  {
    name: 'AutoHub.API',
    title: 'AutoHub API',
    description:
      'Production-ready .NET 8 Web API for automotive dealership management: Identity with JWT, role-based access (Admin/Dealer/Customer), dynamic query filtering, image management, Unit of Work and AutoMapper.',
    tags: ['.NET 8', 'Web API', 'JWT', 'RBAC', 'AutoMapper'],
    language: 'C#',
    updated: '2026-09',
  },
  {
    name: 'LogiChain',
    title: 'LogiChain',
    description:
      'Logistics & shipment management web app with real-time vehicle telemetry tracking using SignalR, automated SMTP notifications, and driver/client management portals.',
    tags: ['.NET', 'SignalR', 'SMTP', 'Real-time'],
    language: 'C#',
    updated: '2026-09',
  },
  {
    name: 'MedCareCore',
    title: 'MedCareCore',
    description:
      'Clinical examination & medical records application with asynchronous background processing for automated notifications and secure encrypted file uploads.',
    tags: ['.NET Core', 'EF Core', 'SQL Server', 'Background jobs'],
    language: 'C#',
    updated: '2026-06',
  },
  {
    name: 'E-Commerce',
    title: 'E-Commerce Platform',
    description:
      'E-commerce platform built with .NET Core MVC, SQL Server and EF Core, using the Repository and Unit of Work patterns for data persistence.',
    tags: ['.NET Core MVC', 'SQL Server', 'Repository', 'Unit of Work'],
    language: 'C#',
    updated: '2026-06',
  },
  {
    name: 'WaterTreatmentSystem',
    title: 'Water Treatment System',
    description:
      'Industrial management platform for RO & UF water plants, featuring real-time analytics, ISO 9001 compliance, and dual-currency budgeting.',
    tags: ['ASP.NET Core MVC', 'Entity Framework', 'ISO 9001'],
    language: 'HTML',
    updated: '2026-06',
  },
  {
    name: 'RepositoryPattrenProject',
    title: 'Repository Pattern API',
    description: 'A project explaining the Repository Pattern and how to apply it in an ASP.NET Core API.',
    tags: ['Web API', 'Repository Pattern'],
    language: 'C#',
    updated: '2026-04',
  },
].map((p) => ({ ...p, url: repo(p.name) }));

// Other backend work (no public repository).
export const otherProjects = [
  {
    title: 'Enterprise API System',
    description: 'Scalable ASP.NET Core Web API project with clean architecture and JWT authentication.',
    tags: ['ASP.NET Core', 'SQL Server', 'Entity Framework'],
  },
  {
    title: 'Task Management System',
    description: 'RESTful API for task management with authentication and role-based authorization.',
    tags: ['Web API', 'Entity Framework', 'JWT'],
  },
  {
    title: 'Shared Housing Real Estate API',
    description:
      'Backend API for a shared housing and real estate platform: property listings, room rentals, authentication, booking management and role-based access control.',
    tags: ['ASP.NET Core Web API', 'EF', 'SQL Server', 'JWT', 'Identity'],
  },
  {
    title: 'Gym & Fitness Management API',
    description:
      'Contributed to scalable backend APIs for a gym platform: workout programs, muscle-building plans, memberships, trainer scheduling and progress tracking.',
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
