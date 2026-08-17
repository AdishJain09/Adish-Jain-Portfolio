import { useEffect } from 'react';

/**
 * Custom hook to trigger scroll animations using IntersectionObserver.
 * Elements with class `.fade-up` will receive `.in-view` when entering the viewport.
 * If elements specify `data-stagger-group`, their `.fade-up` children are staggered by 90ms.
 */
export function useScrollAnimation() {
  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      document.querySelectorAll('.fade-up').forEach((el) => {
        el.classList.add('in-view');
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;

          // Check if parent has a stagger group
          if (target.dataset.staggerIndex !== undefined) {
            const index = parseInt(target.dataset.staggerIndex, 10) || 0;
            setTimeout(() => {
              target.classList.add('in-view');
            }, index * 90);
          } else {
            target.classList.add('in-view');
          }
          observer.unobserve(target);
        }
      });
    }, observerOptions);

    // Find all fade-up elements
    const elements = document.querySelectorAll('.fade-up');
    elements.forEach((el, idx) => {
      // If inside a stagger container, assign stagger index
      const parentStagger = el.closest('[data-stagger-parent]');
      if (parentStagger) {
        const siblings = Array.from(parentStagger.querySelectorAll('.fade-up'));
        const elIdx = siblings.indexOf(el);
        if (elIdx !== -1) {
          el.dataset.staggerIndex = elIdx;
        }
      }
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, []);
}
