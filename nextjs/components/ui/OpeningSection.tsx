'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: marked data-loops-paused while its first screen is off screen, so its CSS pauses the loops. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const screen = ref.current?.querySelector('.op__screen--1');
    if (!screen) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setPaused(!entry.isIntersecting); });
    observer.observe(screen);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-loops-paused={paused ? '' : undefined} />;
}
