import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sun, Moon, Download, ArrowUpRight, MapPin, Menu, X,
  Server, Database, ShieldCheck, Wrench, FolderGit2,
} from 'lucide-react';
import { profile, skillGroups, githubProjects, otherProjects, earlyRepos } from './data';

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

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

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
    <span className="rounded-full border border-line bg-raised/60 px-3 py-1 text-xs font-medium text-muted">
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

export default function Portfolio() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {
      /* storage unavailable */
    }
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const external = { target: '_blank', rel: 'noopener noreferrer' };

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
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-accent/60 font-display text-lg text-accent">
              {profile.initials}
            </span>
            <span className="text-sm font-semibold tracking-wide">{profile.name}</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted transition hover:text-ink">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted md:hidden"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="border-t border-line bg-bg/95 backdrop-blur-xl md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm text-muted hover:text-ink"
                >
                  {l.label}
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
          <div>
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
              {profile.status}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-6xl leading-[1.02] tracking-tight md:text-8xl"
            >
              {profile.name.split(' ')[0]}{' '}
              <span className="italic text-accent">{profile.name.split(' ')[1]}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 font-mono text-sm uppercase tracking-[0.18em] text-muted"
            >
              {profile.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              {profile.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <ButtonLink href="#projects" variant="primary">
                View projects <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink href={profile.cv} download>
                <Download size={16} /> Download CV
              </ButtonLink>
              <ButtonLink href={profile.github} {...external}>
                <GithubIcon size={16} /> GitHub
              </ButtonLink>
              <ButtonLink href={profile.linkedin} {...external}>
                <LinkedinIcon size={16} /> LinkedIn
              </ButtonLink>
            </motion.div>
          </div>

          {/* Code card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="hidden lg:block"
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/10">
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
                  {'  '}<span className="text-accent">string</span> Name = <span className="text-emerald-600 dark:text-emerald-400">"{profile.name}"</span>;
                  {'\n'}
                  {'  '}<span className="text-accent">string</span> Base = <span className="text-emerald-600 dark:text-emerald-400">"{profile.location}"</span>;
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
                <div className="font-display text-4xl text-accent">{profile.publicRepos}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted">Public repositories</div>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <MapPin size={15} className="text-accent" /> {profile.location}
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-muted">Remote friendly</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeader index="01" eyebrow="About" title="Building the systems behind the screen." />

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div {...fadeUp} className="rounded-2xl border border-line bg-surface p-8 md:p-10">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">About me</h3>
              <p className="text-lg leading-8 text-muted">{profile.about}</p>
            </motion.div>

            <motion.div
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: 0.1 }}
              dir="rtl"
              lang="ar"
              className="rounded-2xl border border-line bg-surface p-8 font-arabic md:p-10"
            >
              <h3 className="mb-4 text-base font-semibold text-accent">نبذة مختصرة</h3>
              <p className="text-lg leading-9 text-muted">{profile.aboutAr}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-line bg-surface/40">
        <div className="mx-auto max-w-6xl px-6 py-28">
          <SectionHeader
            index="02"
            eyebrow="Tech stack"
            title="Tools I work with."
            subtitle="Technologies and tools I use to design, build, and secure backend systems."
          />

          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((g, i) => {
              const Icon = icons[g.icon];
              return (
                <motion.div
                  key={g.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                  className="bg-bg p-8"
                >
                  <Icon size={22} className="mb-6 text-accent" strokeWidth={1.5} />
                  <h3 className="mb-5 font-display text-2xl">{g.title}</h3>
                  <ul className="space-y-3">
                    {g.items.map((s) => (
                      <li key={s} className="flex items-center gap-3 text-sm text-muted">
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {s}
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
          <SectionHeader
            index="03"
            eyebrow="Selected work"
            title="Projects on GitHub."
            subtitle="Backend systems and web applications from my public repositories."
          />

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
                      <FolderGit2 size={14} /> {p.name}
                    </div>
                    <h3 className="font-display text-3xl leading-tight">{p.title}</h3>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <ArrowUpRight size={18} />
                  </span>
                </div>

                <p className="mb-8 flex-1 leading-7 text-muted">{p.description}</p>

                <div className="flex flex-wrap items-center gap-2">
                  {p.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-xs text-muted">
                  <span className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColor[p.language] }} />
                    {p.language}
                  </span>
                  <span className="font-mono">Updated {p.updated}</span>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Other work */}
          <motion.h3 {...fadeUp} className="mb-6 mt-24 font-display text-3xl">
            More backend work
          </motion.h3>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {otherProjects.map((p) => (
              <motion.div key={p.title} {...fadeUp} className="grid gap-4 p-6 md:grid-cols-[1fr_1.4fr] md:gap-10 md:p-8">
                <h4 className="text-lg font-semibold">{p.title}</h4>
                <div>
                  <p className="leading-7 text-muted">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Early repos */}
          <motion.div {...fadeUp} className="mt-16">
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">Early front-end repositories</h3>
            <div className="flex flex-wrap gap-3">
              {earlyRepos.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  {...external}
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
              <div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">04 — Contact</div>
              <h2 className="mx-auto max-w-2xl font-display text-5xl leading-tight md:text-6xl">
                Let’s work <span className="italic text-accent">together</span>.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Open for backend development opportunities, freelance projects, and collaboration.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-3">
                <ButtonLink href={profile.github} variant="primary" {...external}>
                  <GithubIcon size={16} /> GitHub Profile
                </ButtonLink>
                <ButtonLink href={profile.linkedin} {...external}>
                  <LinkedinIcon size={16} /> LinkedIn Profile
                </ButtonLink>
                <ButtonLink href={profile.cv} download>
                  <Download size={16} /> Download CV
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:flex-row">
          <span>© 2026 {profile.name} — .NET Backend Developer</span>
          <div className="flex items-center gap-4">
            <a href={profile.github} {...external} aria-label="GitHub" className="transition hover:text-accent">
              <GithubIcon />
            </a>
            <a href={profile.linkedin} {...external} aria-label="LinkedIn" className="transition hover:text-accent">
              <LinkedinIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
