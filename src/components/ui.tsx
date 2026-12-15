import { animate, motion, useMotionValue, useTransform, type Variants } from 'framer-motion';
import { Fragment, useEffect, useRef, type ReactNode } from 'react';

export const ease = [0.22, 1, 0.36, 1] as const;

export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export const stagger = (gap = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'article' | 'li' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, ease, delay }}
    >
      {children}
    </M>
  );
}

/** Splits a heading into words that slide up from a mask. */
export function SplitWords({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(' ');
  return (
    <motion.span className={className} initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger(0.06, delay)} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="mask" aria-hidden>
            <motion.span className="mask-in" variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease } } }}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.span>
  );
}

/** Counts up to a number when it scrolls into view. */
export function CountUp({ value, decimals = 0, prefix = '', suffix = '' }: { value: number; decimals?: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => `${prefix}${v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`);
  useEffect(() => {
    // Start once the number reaches the lower part of the screen, or has been
    // scrolled past (a jump link), so it can never be left stuck at zero.
    let started = false;
    let ctl: { stop: () => void } | undefined;
    const check = () => {
      const el = ref.current;
      if (started || !el || el.getBoundingClientRect().top > window.innerHeight * 0.9) return;
      started = true;
      window.removeEventListener('scroll', check);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) mv.set(value);
      else ctl = animate(mv, value, { duration: 1.6, ease });
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => { window.removeEventListener('scroll', check); ctl?.stop(); };
  }, [value, mv]);
  return <motion.span ref={ref}>{text}</motion.span>;
}
