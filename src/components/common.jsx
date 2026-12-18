import { motion } from 'framer-motion';
import { fadeUp } from '../motion';

export function SectionHeader({ index, eyebrow, title, subtitle }) {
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

export function Tag({ children }) {
  return (
    <span dir="ltr" className="rounded-full border border-line bg-raised/60 px-3 py-1 text-xs font-medium text-muted">
      {children}
    </span>
  );
}
