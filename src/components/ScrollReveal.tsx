import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  offsetY?: number;
  sx?: SxProps<Theme>;
}

export function ScrollReveal({
  children,
  delay = 0,
  offsetY = 18,
  sx,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold: 0.06,
        rootMargin: '0px 0px -24px 0px',
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={ref}
      sx={[
        {
          height: '100%',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${offsetY}px, 0)`,
          transition: `opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
          willChange: 'opacity, transform',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}
