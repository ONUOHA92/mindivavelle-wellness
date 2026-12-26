'use client';

import { motion } from 'motion/react';
import type { CSSProperties, ReactNode } from 'react';

export default function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up';
  style?: CSSProperties;
}) {
  const offset =
    direction === 'left'
      ? { x: -40, y: 0 }
      : direction === 'right'
        ? { x: 40, y: 0 }
        : { x: 0, y: 18 };

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0.85, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
