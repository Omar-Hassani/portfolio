import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun, Moon, Download, ArrowUpRight, MapPin, Menu, X,
  Server, Database, ShieldCheck, Wrench,
} from 'lucide-react';
import { ui, profile, skillGroups } from './data';
import { fadeUp } from './motion';
import { SectionHeader } from './components/common';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './components/icons';
import ProjectsSection from './components/Projects';

const icons = { Server, Database, ShieldCheck, Wrench };

const navKeys = ['about', 'skills', 'projects', 'contact'];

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
              <ButtonLink href={profile.cv[lang]} download>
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
      <ProjectsSection lang={lang} t={t} tr={tr} />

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
                <ButtonLink href={profile.cv[lang]} download>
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
