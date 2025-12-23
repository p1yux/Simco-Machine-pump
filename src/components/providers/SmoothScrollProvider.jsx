'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';

export default function SmoothScrollProvider({ children }) {
  const lenisRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      gestureOrientation: 'vertical',
    });

    lenisRef.current = lenis;

    const applyParallax = ({ scroll }) => {
      const layers = document.querySelectorAll('[data-parallax]');
      layers.forEach((layer) => {
        const speed = Number(layer.dataset.parallax) || 0.05;
        layer.style.transform = `translate3d(0, ${-scroll * speed}px, 0)`;
      });
    };

    lenis.on('scroll', applyParallax);

    const raf = (time) => {
      lenis.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };

    rafRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      lenis.off('scroll', applyParallax);
      lenis.destroy();

      const layers = document.querySelectorAll('[data-parallax]');
      layers.forEach((layer) => {
        layer.style.transform = '';
      });
    };
  }, []);

  return children;
}

