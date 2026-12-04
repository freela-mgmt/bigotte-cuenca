'use client';
import { useEffect, useRef, type ReactNode } from 'react';

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      const tokens = getComputedStyle(element);
      const distance = tokens.getPropertyValue('--reveal-distance').trim();
      const duration = parseFloat(tokens.getPropertyValue('--motion-reveal'));
      const easing = tokens.getPropertyValue('--ease-out').trim();
      element.animate([{ opacity: .3, transform: `translateY(${distance})` }, { opacity: 1, transform: 'translateY(0)' }], { duration, easing });
      observer.disconnect();
    }, { threshold: .15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
