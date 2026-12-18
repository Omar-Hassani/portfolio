import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun, Moon, Download, ArrowUpRight, MapPin, Menu, X,
  Server, Database, ShieldCheck, Wrench, FolderGit2,
} from 'lucide-react';
import { ui, profile, skillGroups, githubProjects, otherProjects, earlyRepos } from './data';

const icons = { Server, Database, ShieldCheck, Wrench };

const langColor = {
  'C#': '#7FA36B',
  HTML: '#D9824B',
  JavaScript: '#D8C04A',
  CSS: '#6C8EBF',
};

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

const WhatsappIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36A9.43 9.43 0 0 1 2.56 12c0-5.22 4.25-9.47 9.49-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.23-4.25 9.48-9.47 9.48Zm8.06-17.55A11.32 11.32 0 0 0 12.05.6C5.77.6.66 5.71.66 12c0 2.01.52 3.97 1.52 5.7L.56 23.4l5.83-1.53a11.37 11.37 0 0 0 5.65 1.44h.01c6.28 0 11.39-5.11 11.39-11.4 0-3.04-1.18-5.9-3.33-8.06Z" />
  </svg>
);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const navKeys = ['about', 'skills', 'projects', 'contact'];

function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div {...fadeUp} className="mb-14 max-w-2xl">
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span>{index}</span>
        <span className="h-px w-10 bg-accent/50" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-4xl leading-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed text-muted">{subtitle}</p>}
    </motion.div>
  );
}

function Tag({ children }) {
  return (
    <span dir="ltr" className="rounded-full border border-line bg-raised/60 px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  );
}

function ButtonLink({ href, children, variant = 'ghost', ...rest }) {
  const base =
    'inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60';
  const styles = {
    primary: 'bg-ink text-bg hover:bg-accent hover:text-bg',
    ghost: 'border border-line text-ink hover:border-accent hover:text-accent',
  };
  return (
    <a href={href} className={`${base} ${styles[variant]}`} {...rest}>
      {children}
    </a>
  );
}

const readStored = (key, fallback) => {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
};

const store = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
};

export default function Portfolio() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [lang, setLang] = useState(() => (readStored('lang', 'en') === 'ar' ? 'ar' : 'en'));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const t = ui[lang];
  const tr = (v) => (v && typeof v === 'object' ? v[lang] : v);
  const [firstName, ...rest] = tr(profile.name).split(' ');
  const lastName = rest.join(' ');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    store('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'عمر حساني — مطوّر Backend' : 'Omar Hassani — .NET Backend Developer';
    store('lang', lang);
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const external = { target: '_blank', rel: 'noopener noreferrer' };
  const toggleLang = () => setLang((l) => (l === 'en' ? 'ar' : 'en'));
  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(t.whatsappGreeting)}`;

  const aboutCards = [
    { key: 'en', dir: 'ltr', heading: 'About me', text: profile.aboutEn, cls: '' },
    { key: 'ar', dir: 'rtl', heading: 'نبذة مختصرة', text: profile.aboutAr, cls: 'font-arabic' },
  ];
  if (lang === 'ar') aboutCards.reverse();

  const iconBtn =
    'flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent';

  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <span
              dir="ltr"
              className="keep-latin flex h-9 w-9 items-center justify-center rounded-full border border-accent/60 font-display text-lg text-accent"
            >
              {profile.initials}
            </span>
            <span className="text-sm font-semibold tracking-wide">{tr(profile.name)}</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navKeys.map((k) => (
              <a key={k} href={`#${k}`} className="text-sm text-muted transition hover:text-ink">
                {t.nav[k]}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLang}
              aria-label={t.langLabel}
              title={t.langLabel}
              className={`${iconBtn} w-auto min-w-9 px-3 text-xs font-semibold`}
            >
              <span className={lang === 'en' ? 'font-arabic text-sm' : ''}>{t.langButton}</span>
            </button>
            <button onClick={() => setDark((d) => !d)} aria-label={t.themeLabel} className={iconBtn}>
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button onClick={() => setMenuOpen((o) => !o)} aria-label={t.menuLabel} className={`${iconBtn} md:hidden`}>
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-line bg-bg/95 backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
              {navKeys.map((k) => (
                <a key={k} href={`#${k}`} onClick={() => setMenuOpen(false)} className="py-3 text-sm text-muted hover:text-ink">
                  {t.nav[k]}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

        <div className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-[1.4fr_1fr]">
          <div key={lang}>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {tr(profile.status)}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-6xl leading-[1.1] tracking-tight md:text-8xl"
            >
              {firstName} <span className="italic text-accent">{lastName}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 font-mono text-sm uppercase tracking-[0.18em] text-muted"
            >
              {tr(profile.role)}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              {tr(profile.intro)}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <ButtonLink href="#projects" variant="primary">
                {t.viewProjects} <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink href={profile.cv} download>
                <Download size={16} /> {t.downloadCv}
              </ButtonLink>
              <ButtonLink href={profile.github} {...external}>
                <GithubIcon size={16} /> GitHub
              </ButtonLink>
              <ButtonLink href={profile.linkedin} {...external}>
                <LinkedinIcon size={16} /> LinkedIn
              </ButtonLink>
            </motion.div>
          </div>

          {/* Code card (always English / LTR) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="hidden lg:block"
          >
            <div dir="ltr" className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10">
              <div className="flex items-center gap-2 border-b border-line px-5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="ml-3 font-mono text-xs text-muted">Developer.cs</span>
              </div>
              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-muted">
                <code>
                  <span className="text-accent">public class</span> <span className="text-ink">Developer</span>
                  {'\n{\n'}
                  {'  '}<span className="text-accent">string</span> Name = <span className="text-emerald-600 dark:text-emerald-400">"{profile.name.en}"</span>;
                  {'\n'}
                  {'  '}<span className="text-accent">string</span> Base = <span className="text-emerald-600 dark:text-emerald-400">"{profile.location.en}"</span>;
                  {'\n'}
                  {'  '}<span className="text-accent">string</span>[] Stack =
                  {'\n'}
                  {'    '}{'{ '}<span className="text-emerald-600 dark:text-emerald-400">"ASP.NET Core"</span>,
                  {'\n'}
                  {'      '}<span className="text-emerald-600 dark:text-emerald-400">"EF Core"</span>, <span className="text-emerald-600 dark:text-emerald-400">"SQL Server"</span>,
                  {'\n'}
                  {'      '}<span className="text-emerald-600 dark:text-emerald-400">"JWT"</span>, <span className="text-emerald-600 dark:text-emerald-400">"Identity"</span>{' };'}
                  {'\n'}
                  {'  '}<span className="text-accent">bool</span> OpenToWork = <span className="text-accent">true</span>;
                  {'\n}'}
                </code>
              </pre>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="keep-latin font-display text-4xl text-accent">{profile.publicRepos}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted">{t.publicRepos}</div>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin size={15} className="text-accent" /> {tr(profile.location)}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-muted">{t.remote}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeader index="01" eyebrow={t.about.eyebrow} title={t.about.title} />

          <div className="grid gap-8 md:grid-cols-2">
            {aboutCards.map((c, i) => (
              <motion.div
                key={c.key}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.1 }}
                dir={c.dir}
                lang={c.key}
                className={`rounded-2xl border border-line bg-surface p-8 md:p-10 ${c.cls}`}
              >
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">{c.heading}</h3>
                <p className={`text-lg text-muted ${c.key === 'ar' ? 'leading-9' : 'leading-8'}`}>{c.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeader index="02" eyebrow={t.skills.eyebrow} title={t.skills.title} subtitle={t.skills.subtitle} />

          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((g, i) => {
              const Icon = icons[g.icon];
              return (
                <motion.div
                  key={g.icon}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                  className="bg-bg p-8"
                >
                  <Icon size={22} className="mb-6 text-accent" strokeWidth={1.5} />
                  <h3 className="mb-5 font-display text-2xl">{tr(g.title)}</h3>
                  <ul className="space-y-3">
                    {g.items.map((s) => (
                      <li key={s} className="flex items-center gap-3 text-sm text-muted">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span dir="ltr">{s}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeader index="03" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

          <div className="grid gap-6 md:grid-cols-2">
            {githubProjects.map((p, i) => (
              <motion.a
                key={p.name}
                href={p.url}
                {...external}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: (i % 2) * 0.08 }}
                className="group flex flex-col rounded-2xl border border-line bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-black/5"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono text-xs text-muted">
                      <FolderGit2 size={14} /> <span dir="ltr">{p.name}</span>
                    </div>
                    <h3 className="font-display text-3xl leading-tight">{tr(p.title)}</h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <p className="mb-8 flex-1 leading-7 text-muted">{tr(p.description)}</p>

                <div className="flex flex-wrap items-center gap-2">
                  {p.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-xs text-muted">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[p.language] }} />
                    {p.language}
                  </span>
                  <span className="font-mono">
                    {t.projects.updated} <span dir="ltr">{p.updated}</span>
                  </span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Other work */}
          <motion.h3 {...fadeUp} className="mb-6 mt-24 font-display text-3xl">
            {t.projects.more}
          </motion.h3>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {otherProjects.map((p) => (
              <motion.div key={p.title.en} {...fadeUp} className="grid gap-4 p-6 md:grid-cols-[1fr_1.4fr] md:gap-10 md:p-8">
                <h4 className="text-lg font-semibold">{tr(p.title)}</h4>
                <div>
                  <p className="leading-7 text-muted">{tr(p.description)}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Early repos */}
          <motion.div {...fadeUp} className="mt-16">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">{t.projects.early}</h3>
            <div className="flex flex-wrap gap-3">
              {earlyRepos.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  {...external}
                  dir="ltr"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-muted transition hover:border-accent hover:text-accent"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: langColor[r.language] }} />
                  {r.name}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl border border-line bg-surface px-8 py-16 text-center md:px-16 md:py-24"
          >
            <div className="pointer-events-none absolute -bottom-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative">
              <div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">04 — {t.contact.eyebrow}</div>
              <h2 className="mx-auto max-w-2xl font-display text-5xl leading-tight md:text-6xl">
                {t.contact.titleA} <span className="italic text-accent">{t.contact.titleB}</span>.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">{t.contact.text}</p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappUrl}
                  {...external}
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-[#0B2B17] transition-all duration-300 hover:bg-[#1EBE5A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]/60"
                >
                  <WhatsappIcon size={16} /> {t.whatsapp}
                </a>
                <ButtonLink href={profile.github} {...external}>
                  <GithubIcon size={16} /> {t.githubProfile}
                </ButtonLink>
                <ButtonLink href={profile.linkedin} {...external}>
                  <LinkedinIcon size={16} /> {t.linkedinProfile}
                </ButtonLink>
                <ButtonLink href={profile.cv} download>
                  <Download size={16} /> {t.downloadCv}
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:flex-row">
          <span>
            © 2026 {tr(profile.name)} — {t.footer}
          </span>
          <div className="flex items-center gap-4">
            <a href={profile.github} {...external} aria-label="GitHub" className="transition hover:text-accent">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} {...external} aria-label="LinkedIn" className="transition hover:text-accent">
              <LinkedinIcon />
            </a>
            <a href={whatsappUrl} {...external} aria-label="WhatsApp" className="transition hover:text-accent">
              <WhatsappIcon />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp button (bottom-right in English, bottom-left in Arabic) */}
      <motion.a
        href={whatsappUrl}
        {...external}
        aria-label={t.whatsapp}
        title={t.whatsapp}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        className="group fixed bottom-20 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-20" />
        <WhatsappIcon size={28} />
      </motion.a>
    </div>
  );
}
