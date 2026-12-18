import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight, X, ChevronLeft, ChevronRight, Home, Dumbbell, Car, Braces, Truck,
  Stethoscope, Droplets, ShoppingBag, Users, Layers, Check, Images,
} from 'lucide-react';
import { featuredProjects, otherRepos } from '../projects';
import { otherProjects } from '../data';
import { fadeUp } from '../motion';
import { SectionHeader, Tag } from './common';
import { GithubIcon } from './icons';

const projectIcons = { Home, Dumbbell, Car, Braces, Truck, Stethoscope, Droplets, ShoppingBag };

const langColor = { 'C#': '#7FA36B', HTML: '#D9824B', JavaScript: '#D8C04A', CSS: '#6C8EBF' };

const external = { target: '_blank', rel: 'noopener noreferrer' };

/* ---------- Visuals ---------- */

// Illustrated cover for repositories that have no screenshots (stylised, not a real screenshot).
function ProjectCover({ p, large = false }) {
  const Icon = projectIcons[p.icon] || Layers;
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${p.accent}55 0%, transparent 55%),
                     radial-gradient(90% 80% at 0% 100%, ${p.accent}30 0%, transparent 60%),
                     rgb(var(--raised))`,
      }}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgb(var(--line)) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--line)) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)',
        }}
      />
      {/* Mock window */}
      <div
        dir="ltr"
        className={`absolute left-[8%] right-[8%] top-[16%] overflow-hidden rounded-xl border border-line bg-surface/90 shadow-2xl shadow-black/20 backdrop-blur ${
          large ? 'bottom-[-6%]' : 'bottom-[-10%]'
        }`}
      >
        <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="ml-2 truncate font-mono text-[10px] text-muted">{p.repo}</span>
        </div>
        {p.cover?.lines ? (
          <div className="space-y-2 p-4 font-mono text-[11px] leading-relaxed sm:text-xs">
            {p.cover.lines.map((line) => {
              const [verb, ...path] = line.split(/\s+/);
              return (
                <div key={line} className="flex gap-3">
                  <span className="w-10 font-semibold" style={{ color: p.accent }}>{verb}</span>
                  <span className="text-muted">{path.join(' ')}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex h-full gap-3 p-3">
            <div className="hidden w-1/5 space-y-2 sm:block">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="h-2 rounded-full bg-line" style={i === 1 ? { background: p.accent, opacity: 0.7 } : undefined} />
              ))}
            </div>
            <div className="flex-1 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-md border border-line p-2">
                    <div className="mb-1.5 h-1.5 w-1/2 rounded-full bg-line" />
                    <div className="h-3 w-2/3 rounded" style={{ background: p.accent, opacity: 0.25 + i * 0.2 }} />
                  </div>
                ))}
              </div>
              <div className="flex h-16 items-end gap-1.5 rounded-md border border-line p-2">
                {[40, 65, 35, 80, 55, 90, 60, 75].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: p.accent, opacity: 0.35 + (i % 3) * 0.2 }} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Category icon badge */}
      <div
        className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg rtl:left-4 rtl:right-auto"
        style={{ background: p.accent }}
      >
        <Icon size={22} strokeWidth={1.75} />
      </div>
    </div>
  );
}

function ProjectMedia({ p, lang, large = false }) {
  const img = p.images[lang === 'ar' && p.heroAr != null ? p.heroAr : 0];
  if (!img) return <ProjectCover p={p} large={large} />;
  return (
    <img
      src={img.src}
      alt=""
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
    />
  );
}

function CategoryBadge({ p, tr }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/85 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
      <span className="h-2 w-2 rounded-full" style={{ background: p.accent }} />
      {tr(p.category)}
    </span>
  );
}

function StackPreview({ stack, max = 4 }) {
  const shown = stack.slice(0, max);
  const rest = stack.length - shown.length;
  return (
    <div className="flex flex-wrap gap-2">
      {shown.map((s) => (
        <Tag key={s}>{s}</Tag>
      ))}
      {rest > 0 && <Tag>+{rest}</Tag>}
    </div>
  );
}

/* ---------- Cards ---------- */

function FeaturedRow({ p, index, lang, tr, t, onOpen }) {
  const reverse = index % 2 === 1;
  return (
    <motion.article
      {...fadeUp}
      className="group grid overflow-hidden rounded-3xl border border-line bg-surface transition-colors duration-300 hover:border-accent/50 lg:grid-cols-12"
    >
      <button
        type="button"
        onClick={() => onOpen(p.id)}
        aria-label={`${t.projects.details}: ${tr(p.title)}`}
        className={`relative overflow-hidden bg-raised lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(90% 80% at 80% 0%, ${p.accent}40 0%, transparent 60%),
                         radial-gradient(80% 70% at 0% 100%, ${p.accent}26 0%, transparent 60%)`,
          }}
        />
        <div className="relative flex h-full items-center justify-center px-5 pb-12 pt-14 sm:px-10 lg:py-14">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-line shadow-2xl shadow-black/30">
            <ProjectMedia p={p} lang={lang} large />
          </div>
        </div>
        <div className="absolute start-4 top-4">
          <CategoryBadge p={p} tr={tr} />
        </div>
        {p.images.length > 1 && (
          <span className="absolute bottom-4 end-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
            <Images size={13} /> {p.images.length}
          </span>
        )}
      </button>

      <div className="flex flex-col p-8 lg:col-span-5 lg:p-10">
        <div className="mb-3 font-mono text-xs text-muted">{tr(p.kind)}</div>
        <h3 className="font-display text-3xl leading-tight md:text-4xl">{tr(p.title)}</h3>
        <p className="mt-4 leading-7 text-muted">{tr(p.tagline)}</p>

        <ul className="mt-6 space-y-2.5">
          {p.features.slice(0, 3).map((f) => (
            <li key={f.en} className="flex gap-3 text-sm text-muted">
              <Check size={16} className="mt-0.5 shrink-0" style={{ color: p.accent }} />
              <span>{tr(f)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <StackPreview stack={p.stack} max={5} />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent"
          >
            {t.projects.details} <ArrowUpRight size={15} />
          </button>
          <a
            href={p.url}
            {...external}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
          >
            <GithubIcon size={15} /> {t.projects.code}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectCard({ p, index, lang, tr, t, onOpen }) {
  return (
    <motion.article
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: (index % 3) * 0.07 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-black/5"
    >
      <button
        type="button"
        onClick={() => onOpen(p.id)}
        aria-label={`${t.projects.details}: ${tr(p.title)}`}
        className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raised"
      >
        <ProjectMedia p={p} lang={lang} />
        <div className="absolute start-3 top-3">
          <CategoryBadge p={p} tr={tr} />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 font-mono text-[11px] text-muted">{tr(p.kind)}</div>
        <h3 className="font-display text-2xl leading-tight">{tr(p.title)}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{tr(p.tagline)}</p>
        <div className="mt-5">
          <StackPreview stack={p.stack} max={3} />
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <button
            type="button"
            onClick={() => onOpen(p.id)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition hover:text-accent"
          >
            {t.projects.details} <ArrowUpRight size={15} />
          </button>
          <a
            href={p.url}
            {...external}
            aria-label={`${t.projects.code}: ${p.repo}`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- Details modal ---------- */

function ProjectModal({ p, lang, tr, t, onClose }) {
  const [shot, setShot] = useState(0);
  const closeRef = useRef(null);
  const count = p.images.length;
  const rtl = lang === 'ar';

  const go = useCallback((delta) => {
    if (count > 1) setShot((s) => (s + delta + count) % count);
  }, [count]);

  useEffect(() => {
    const previous = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(rtl ? -1 : 1);
      if (e.key === 'ArrowLeft') go(rtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [onClose, go, rtl]);

  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const current = p.images[shot];

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-0 backdrop-blur-sm sm:p-6 md:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl overflow-hidden bg-surface shadow-2xl sm:rounded-3xl sm:border sm:border-line"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface/95 px-6 py-4 backdrop-blur md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.accent }} />
            <h3 id="project-modal-title" className="truncate font-display text-xl md:text-2xl">{tr(p.title)}</h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
          >
            <X size={18} />
          </button>
        </div>

        {/* Gallery */}
        <div className="border-b border-line bg-raised">
          <div className="relative aspect-[16/10] w-full overflow-hidden">
            {current ? (
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={tr(current.caption)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </AnimatePresence>
            ) : (
              <ProjectCover p={p} large />
            )}
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.projects.prev}
                  className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                >
                  <PrevIcon size={20} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.projects.next}
                  className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur transition hover:bg-black/75"
                >
                  <NextIcon size={20} />
                </button>
              </>
            )}
          </div>
          <div className="flex items-center justify-between gap-4 px-6 py-3 text-xs text-muted md:px-8">
            <span>{current ? tr(current.caption) : t.projects.noShots}</span>
            {count > 1 && <span className="font-mono" dir="ltr">{shot + 1} / {count}</span>}
          </div>
          {count > 1 && (
            <div className="flex gap-2 overflow-x-auto px-6 pb-4 md:px-8">
              {p.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setShot(i)}
                  aria-label={tr(img.caption)}
                  aria-current={i === shot}
                  className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                    i === shot ? 'border-accent' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img.src} alt="" decoding="async" className="h-full w-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="grid gap-10 p-6 md:grid-cols-[1.6fr_1fr] md:p-8">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">{t.projects.overview}</div>
            <p className="leading-8 text-muted">{tr(p.overview)}</p>

            <div className="mb-4 mt-8 text-xs font-semibold uppercase tracking-wider text-accent">{t.projects.features}</div>
            <ul className="space-y-3">
              {p.features.map((f) => (
                <li key={f.en} className="flex gap-3 leading-7 text-muted">
                  <Check size={18} className="mt-1 shrink-0" style={{ color: p.accent }} />
                  <span>{tr(f)}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-8">
            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">{t.projects.stack}</div>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">{t.projects.architecture}</div>
              <ul className="space-y-2">
                {p.architecture.map((a) => (
                  <li key={a.en} className="flex gap-2.5 text-sm leading-6 text-muted">
                    <Layers size={15} className="mt-1 shrink-0 text-accent" />
                    <span>{tr(a)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">{t.projects.roles}</div>
              <div className="flex flex-wrap gap-2">
                {tr(p.roles).map((r) => (
                  <span key={r} className="inline-flex items-center gap-1.5 rounded-full bg-raised px-3 py-1 text-xs text-muted">
                    <Users size={12} /> {r}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={p.url}
              {...external}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bg transition hover:bg-accent"
            >
              <GithubIcon size={16} /> {t.projects.code}
              <ArrowUpRight size={15} />
            </a>
            <div className="text-center font-mono text-xs text-muted">
              {t.projects.updated} <span dir="ltr">{p.updated}</span>
            </div>
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Section ---------- */

export default function ProjectsSection({ lang, t, tr }) {
  const [openId, setOpenId] = useState(null);
  const close = useCallback(() => setOpenId(null), []);
  const open = featuredProjects.find((p) => p.id === openId);
  const [first, second, ...rest] = featuredProjects;

  return (
    <section id="projects" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <SectionHeader index="03" eyebrow={t.projects.eyebrow} title={t.projects.title} subtitle={t.projects.subtitle} />

        <div className="space-y-8">
          {[first, second].map((p, i) => (
            <FeaturedRow key={p.id} p={p} index={i} lang={lang} tr={tr} t={t} onOpen={setOpenId} />
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} lang={lang} tr={tr} t={t} onOpen={setOpenId} />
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

        {/* Other repositories */}
        <motion.div {...fadeUp} className="mt-16">
          <h3 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">{t.projects.early}</h3>
          <div className="flex flex-wrap gap-3">
            {otherRepos.map((r) => (
              <a
                key={r.name}
                href={r.url}
                {...external}
                title={r.desc ? tr(r.desc) : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-muted transition hover:border-accent hover:text-accent"
              >
                <span className="h-2 w-2 rounded-full" style={{ background: langColor[r.language] }} />
                <span dir="ltr" className="font-mono">{r.name}</span>
                {r.desc && <span className="hidden sm:inline">· {tr(r.desc)}</span>}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && <ProjectModal key={open.id} p={open} lang={lang} tr={tr} t={t} onClose={close} />}
      </AnimatePresence>
    </section>
  );
}
