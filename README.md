# 👨‍💻 Omar Mahmoud Hassani — Personal Portfolio

Personal portfolio of **Omar Hassani**, a Back-End .NET Developer building scalable Web APIs with ASP.NET Core, C#, Entity Framework and SQL Server.

🔗 **Live site:** [omar-hassani-portfolio-v2.netlify.app](https://omar-hassani-portfolio-v2.netlify.app/)

---

## 🚀 Features

- 🌐 **Arabic / English**: one-click language switch with full right-to-left (RTL) layout; the choice is remembered.
- 🌗 **Dark / Light mode**: elegant ink and ivory themes with a champagne-gold accent, also remembered between visits.
- 💼 **Projects from GitHub**: featured cards for public repositories (e.g. *AutoHub.API*, *LogiChain*, *MedCareCore*, *CarSellingAndRental*) with tech tags and direct repo links.
- 📄 **Downloadable CV**: one-click download from the hero and contact sections.
- 💬 **WhatsApp contact**: a floating button (always visible) plus buttons in the contact section and footer that open a chat with a ready-made greeting in the visitor's language.
- 📱 **Fully responsive**: works on mobile, tablet and desktop, with a mobile navigation menu.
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
│   └── Omar-Hassani-CV.pdf   # CV served for download
├── src/
│   ├── App.jsx               # Page layout and components
│   ├── data.js               # All content (English + Arabic): profile, skills, projects
│   ├── index.css             # Theme colors (light/dark) and RTL typography
│   └── main.jsx              # Entry point
├── index.html
└── tailwind.config.js
```

To update the site's text or projects, edit **`src/data.js`**. Each text field has an `en` and an `ar` version. The WhatsApp number (`profile.whatsapp`, digits only) and the greeting messages (`whatsappGreeting`) are there too.

---

## 👨‍💻 Author

**Omar Mahmoud Hassani**: Software Engineer | .NET Backend Developer

- 📍 Hama, Syria
- 💼 Freelance .NET Developer on Upwork
- GitHub: [@Omar-Hassani](https://github.com/Omar-Hassani)
- LinkedIn: [omar-hassany](https://www.linkedin.com/in/omar-hassany-261628289)
- WhatsApp: [+963 962 525 809](https://wa.me/963962525809)
