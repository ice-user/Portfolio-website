import * as React from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * Ultra-thin iridescent teal -> coral scroll progress bar pinned to the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none will-change-transform"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-teal) 0%, var(--accent-cobalt) 52%, var(--accent-amber) 100%)',
      }}
    />
  );
}

/**
 * Snappy staggered blur-to-sharp word reveal for monumental display headings.
 */
export function BlurRevealText({
  text,
  className,
  delay = 0.02,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');

  if (reduce) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn('inline-flex flex-wrap justify-center gap-x-[0.26em]', className)}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 14, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.42,
            delay: delay + idx * 0.055,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Magnetic wrapper that crisply pulls interactive pill buttons toward the cursor.
 */
export function Magnetic({
  children,
  strength = 0.22,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 360, damping: 24, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 360, damping: 24, mass: 0.35 });

  if (reduce) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className={cn('inline-flex will-change-transform', className)}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const rect = e.currentTarget.getBoundingClientRect();
        const dx = e.clientX - (rect.left + rect.width / 2);
        const dy = e.clientY - (rect.top + rect.height / 2);
        x.set(dx * strength);
        y.set(dy * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Atmospheric Bento card with snappy spring scroll reveal and GPU-cheap spotlight glow.
 */
export function SpotlightBentoCard({
  children,
  className,
  glow = 'teal',
  delay = 0,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: 'teal' | 'amber' | 'cobalt';
  delay?: number;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  const glowColor =
    glow === 'amber'
      ? 'var(--spotlight-warm)'
      : glow === 'cobalt'
        ? 'rgba(96, 165, 250, 0.14)'
        : 'var(--spotlight)';

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${mx}px ${my}px, ${glowColor}, transparent 70%)`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 26,
        delay: Math.min(delay, 0.14),
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onPointerLeave={() => {
        mx.set(-300);
        my.set(-300);
      }}
      onClick={onClick}
      className={cn(
        'group relative surface-card rounded-3xl overflow-hidden transition-colors duration-200 hover:border-[var(--border-strong)]',
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ background: spotlightBg }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Pre-feathered radial-gradient aurora orbs (zero expensive CSS filter: blur() passes per frame).
 */
export function AmbientAurora({
  variant = 'hero',
}: {
  variant?: 'hero' | 'dossiers' | 'contact';
}) {
  const tealGrad =
    'radial-gradient(circle, rgba(45,212,191,0.22) 0%, rgba(45,212,191,0.08) 38%, rgba(45,212,191,0) 72%)';
  const amberGrad =
    'radial-gradient(circle, rgba(251,146,60,0.18) 0%, rgba(251,146,60,0.06) 40%, rgba(251,146,60,0) 72%)';

  if (variant === 'dossiers') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-orb-a absolute -top-36 left-[6%] w-[640px] h-[640px] rounded-full"
          style={{ background: tealGrad }}
        />
        <div
          className="aurora-orb-b absolute -bottom-40 right-[4%] w-[680px] h-[680px] rounded-full"
          style={{ background: amberGrad }}
        />
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-orb-a absolute -top-32 -right-24 w-[520px] h-[520px] rounded-full"
          style={{ background: tealGrad }}
        />
        <div
          className="aurora-orb-b absolute -bottom-36 left-[10%] w-[500px] h-[500px] rounded-full"
          style={{ background: amberGrad }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="aurora-orb-a absolute -top-16 left-[10%] w-[740px] h-[740px] rounded-full"
        style={{ background: tealGrad }}
      />
      <div
        className="aurora-orb-b absolute -bottom-24 right-[8%] w-[720px] h-[720px] rounded-full"
        style={{ background: amberGrad }}
      />
    </div>
  );
}
