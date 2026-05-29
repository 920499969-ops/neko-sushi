import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface Props {
  children: ReactNode;
  speed?: number;
  amplitude?: number;
  className?: string;
}

export default function FloatingElement({ children, speed = 3, amplitude = 8, className = '' }: Props) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -amplitude, 0] }}
      transition={{
        duration: speed + Math.random() * 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
}
