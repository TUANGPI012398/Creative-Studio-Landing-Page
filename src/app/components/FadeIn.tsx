import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  stagger?: boolean;
  staggerIndex?: number;
}

export function FadeIn({ children, delay = 0, className = '', stagger = false, staggerIndex = 0 }: FadeInProps) {
  const actualDelay = stagger ? staggerIndex * 0.08 : delay;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut", delay: actualDelay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}