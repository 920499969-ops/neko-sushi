import { useState, useCallback, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Bubble {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  color: string;
}

export function useBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  const triggerBubbles = useCallback((count = 10) => {
    const newBubbles: Bubble[] = Array.from({ length: count }, (_, i) => ({
      id: Date.now() + i,
      size: 8 + Math.random() * 20,
      x: (Math.random() - 0.5) * 80,
      y: -(40 + Math.random() * 60),
      duration: 0.6 + Math.random() * 0.6,
      delay: Math.random() * 0.15,
      color: Math.random() > 0.5 ? 'rgba(168, 200, 216, 0.6)' : 'rgba(200, 220, 240, 0.5)',
    }));
    setBubbles(prev => [...prev, ...newBubbles]);
    setTimeout(() => {
      setBubbles(prev => prev.filter(b => !newBubbles.find(nb => nb.id === b.id)));
    }, 1500);
  }, []);

  const BubbleContainer = ({ children, className = '' }: { children?: ReactNode; className?: string }) => (
    <span style={{ position: 'relative', display: 'inline-flex' }} className={className}>
      {children}
      <AnimatePresence>
        {bubbles.map(b => (
          <motion.span
            key={b.id}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: b.size,
              height: b.size,
              borderRadius: '50%',
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), ${b.color})`,
              border: '1px solid rgba(255,255,255,0.5)',
              pointerEvents: 'none',
              zIndex: 20,
            }}
            initial={{ opacity: 0.8, scale: 0.3, x: 0, y: 0 }}
            animate={{ opacity: 0, scale: 1.5, x: b.x, y: b.y }}
            exit={{ opacity: 0 }}
            transition={{ duration: b.duration, delay: b.delay, ease: 'easeOut' }}
          />
        ))}
      </AnimatePresence>
    </span>
  );

  return { bubbles, triggerBubbles, BubbleContainer };
}
