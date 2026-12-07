import React, { useEffect, useRef } from 'react';

// Soft radial glow that follows the mouse on desktop pointers.
// Disabled on touch devices and when the user prefers reduced motion.
export default function CursorSpotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = ref.current;
    if (!el || !finePointer || reduceMotion) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          el.style.setProperty('--spot-x', `${x}px`);
          el.style.setProperty('--spot-y', `${y}px`);
          el.style.opacity = '1';
          frame = 0;
        });
      }
    };
    const onLeave = () => { el.style.opacity = '0'; };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-spotlight" />;
}
