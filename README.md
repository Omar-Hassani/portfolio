# 👨‍💻 Omar Mahmoud Hassani — Personal Portfolio

Personal portfolio of **Omar Hassani**, a Back-End .NET Developer building scalable Web APIs with ASP.NET Core, C#, Entity Framework and SQL Server.

🔗 **Live site:** [omar-hassani-portfolio-v2.netlify.app](https://omar-hassani-portfolio-v2.netlify.app/)

---

## 🚀 Features

- 🌐 **Arabic / English**: one-click language switch with full right-to-left (RTL) layout; the choice is remembered.
- 🌗 **Dark / Light mode**: elegant ink and ivory themes with a champagne-gold accent, also remembered between visits.
- 💼 **Featured projects with case studies**: nine GitHub projects, each with a card and a details window: screenshot gallery (keyboard navigation), overview, key features, architecture, tech stack, target users and a link to the source code. Screenshots come from each repository's `docs/screenshots` folder; a project without screenshots (the AutoHub API) gets an illustrated cover.
- 📄 **Downloadable CV in two languages**: one-click download from the hero and contact sections. The English CV is served in English mode, and the Arabic CV in Arabic mode.
- 💬 **WhatsApp contact**: a floating button (always visible) plus buttons in the contact section and footer that open a chat with a ready-made greeting in the visitor's language.
- 📱 **Fully responsive**: works on mobile, tablet and desktop, with a mobile navigation menu.
- ⚡ **Optimized images**: project screenshots are served as WebP and lazy-loaded.
- ✨ **Subtle animations**: scroll-in transitions powered by Framer Motion.

---

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| UI | [React 19](https://react.dev/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) with CSS custom properties for theming |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide](https://lucide.dev/) |
| Fonts | Google Fonts: Instrument Serif, Inter, IBM Plex Sans Arabic, JetBrains Mono |
| Build tool | [Vite](https://vitejs.dev/) |
| Linting | ESLint |

---

## 🗂️ Featured Projects

| Project | Field | Stack |
|---|---|---|
| [Dar — Real Estate Marketplace](https://github.com/Omar-Hassani/dar-real-estate) | Real estate | ASP.NET Core 9 API, Angular 21, SignalR, Hangfire |
| [IronForge Gym Platform](https://github.com/Omar-Hassani/IronForge-Gym) | Fitness | ASP.NET Core 9 API, Angular 21, Tailwind CSS 4 |
| [CarHub — Car Sales & Rental](https://github.com/Omar-Hassani/CarSellingAndRental) | Automotive | ASP.NET Core MVC (.NET 7), online deposits, local AI (Ollama) |
| [Home Services Marketplace](https://github.com/Omar-Hassani/HomeServices) | Services | ASP.NET Core MVC (.NET 9), EF Core 9, SQL Server |
| [LogiChain](https://github.com/Omar-Hassani/LogiChain) | Logistics | ASP.NET Core 8 MVC, SignalR, Leaflet |
| [MedCareCore](https://github.com/Omar-Hassani/MedCareCore) | Healthcare | ASP.NET Core MVC (.NET 8), EF Core |
| [Water Treatment System](https://github.com/Omar-Hassani/WaterTreatmentSystem) | Industrial | ASP.NET Core MVC (.NET 10), xUnit |
| [E-Commerce Store](https://github.com/Omar-Hassani/E-Commerce) | E-commerce | ASP.NET Core MVC, Repository + Unit of Work |
| [AutoHub API](https://github.com/Omar-Hassani/AutoHub.API) | Automotive | ASP.NET Core (.NET 10) REST API, JWT, Docker |

---

## ⚙️ Local Setup

### Prerequisites

- **Node.js** 20.19+ or 22.12+ (required by Vite)
- **npm**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Omar-Hassani/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

   Then open the URL shown in the terminal (usually <http://localhost:5173>).

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

---

## 📁 Project Structure

```
├── public/
│   ├── Omar-Hassani-CV.pdf   # English CV (served in English mode)
│   ├── Omar-Hassani-CV-ar.pdf # Arabic CV (served in Arabic mode)
│   └── projects/             # Project screenshots (WebP)
├── src/
│   ├── App.jsx               # Page layout
│   ├── components/
│   │   ├── Projects.jsx      # Projects section: cards, covers, details window
│   │   ├── common.jsx        # Shared UI (section header, tags)
│   │   └── icons.jsx         # GitHub / LinkedIn / WhatsApp icons
│   ├── data.js               # Site content (English + Arabic): UI text, profile, skills
│   ├── projects.js           # Featured projects content (English + Arabic)
│   ├── motion.js             # Shared animation settings
│   ├── index.css             # Theme colors (light/dark) and RTL typography
│   └── main.jsx              # Entry point
├── index.html
├── netlify.toml              # Netlify build settings
└── tailwind.config.js
```

- **Site text** (UI labels, profile, skills, WhatsApp number and greeting): edit **`src/data.js`**.
- **Projects**: edit **`src/projects.js`**. Each text field has an `en` and an `ar` version.
- **Adding screenshots to a project**: put WebP images in `public/projects/<id>/` and list them in that project's `images` array. The first image is used on the card.

---

## 👨‍💻 Author

**Omar Mahmoud Hassani**: Software Engineer | .NET Backend Developer

- 📍 Hama, Syria
- 💼 Freelance .NET Developer on Upwork
- GitHub: [@Omar-Hassani](https://github.com/Omar-Hassani)
- LinkedIn: [omar-hassany](https://www.linkedin.com/in/omar-hassany-261628289)
- WhatsApp: [+963 962 525 809](https://wa.me/963962525809)
