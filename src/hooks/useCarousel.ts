import { useState, useCallback, useEffect, useRef } from 'react';

export function useCarousel(totalSlides: number, autoAdvanceMs = 5000) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const goTo = useCallback((index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(((index % totalSlides) + totalSlides) % totalSlides);
  }, [current, totalSlides]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(next, autoAdvanceMs);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [isHovered, next, autoAdvanceMs]);

  return {
    current,
    direction,
    goTo,
    next,
    prev,
    isHovered,
    setIsHovered,
  };
}
