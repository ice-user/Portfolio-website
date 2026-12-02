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
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left pointer-events-none"
      style={{
        scaleX,
        background:
          'linear-gradient(90deg, var(--accent-teal) 0%, var(--accent-cobalt) 52%, var(--accent-amber) 100%)',
      }}
    />
  );
}

/**
 * Staggered blur-to-sharp word reveal for monumental display headings.
 */
export function BlurRevealText({
  text,
  className,
  delay = 0.06,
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
          initial={{ opacity: 0, y: 18, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.65,
            delay: delay + idx * 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Magnetic wrapper that subtly pulls interactive pill buttons toward the cursor.
 */
export function Magnetic({
  children,
  strength = 0.24,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  if (reduce) {
    return <div className={cn('inline-flex', className)}>{children}</div>;
  }

  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className={cn('inline-flex', className)}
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
 * Atmospheric Bento card with spring scroll reveal and pointer-tracking iridescent spotlight.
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

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, ${glowColor}, transparent 72%)`;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        type: 'spring',
        stiffness: 190,
        damping: 24,
        delay,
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
        'group relative surface-card rounded-3xl overflow-hidden transition-colors duration-300 hover:border-[var(--border-strong)]',
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: spotlightBg }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Floating ambient iridescent aurora orbs (purely decorative, pointer-events-none).
 */
export function AmbientAurora({
  variant = 'hero',
}: {
  variant?: 'hero' | 'dossiers' | 'contact';
}) {
  if (variant === 'dossiers') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-orb-a absolute -top-24 left-[12%] w-[420px] h-[420px] rounded-full blur-[110px] opacity-30 dark:opacity-25"
          style={{ background: 'radial-gradient(circle, var(--accent-teal), transparent 70%)' }}
        />
        <div
          className="aurora-orb-b absolute -bottom-28 right-[10%] w-[440px] h-[440px] rounded-full blur-[120px] opacity-25 dark:opacity-22"
          style={{ background: 'radial-gradient(circle, var(--accent-amber), transparent 70%)' }}
        />
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="aurora-orb-a absolute -top-20 -right-12 w-[340px] h-[340px] rounded-full blur-[95px] opacity-30 dark:opacity-25"
          style={{ background: 'radial-gradient(circle, var(--accent-teal), transparent 70%)' }}
        />
        <div
          className="aurora-orb-b absolute -bottom-24 left-[15%] w-[320px] h-[320px] rounded-full blur-[100px] opacity-20 dark:opacity-20"
          style={{ background: 'radial-gradient(circle, var(--accent-amber), transparent 70%)' }}
        />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="aurora-orb-a absolute top-[8%] left-[18%] w-[480px] h-[480px] rounded-full blur-[125px] opacity-30 dark:opacity-28"
        style={{ background: 'radial-gradient(circle, var(--accent-teal), transparent 68%)' }}
      />
      <div
        className="aurora-orb-b absolute bottom-[6%] right-[16%] w-[460px] h-[460px] rounded-full blur-[130px] opacity-25 dark:opacity-24"
        style={{ background: 'radial-gradient(circle, var(--accent-amber), transparent 68%)' }}
      />
    </div>
  );
}
