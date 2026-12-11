'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#on-tap', label: 'On tap' },
  { href: '#flights', label: 'Flights' },
  { href: '#brew-day', label: 'Brew day' },
  { href: '#taproom', label: 'Taproom' },
  { href: '#events', label: 'Events' },
  { href: '#visit', label: 'Visit' }
];

/** navigation: top bar: two-line wordmark, section links, Book a table button; phone menu overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const focusAfter = useRef<'open' | 'close' | null>(null);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // The menu covers the page: stop the smooth wheel scrolling under it and move focus.
  useEffect(() => {
    openRef.current = open;
    if (focusAfter.current === 'close') closeButton.current?.focus();
    if (focusAfter.current === 'open') openButton.current?.focus();
    focusAfter.current = null;
  }, [open]);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let lastY = scrollY, travel = 0;
    const onScroll = () => {
      const y = scrollY, delta = y - lastY;
      lastY = y;
      setScrolled(y > 40);
      if (openRef.current) return;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120 || travel < -12) setHiddenBar(false);
      else if (travel > 12) setHiddenBar(true);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const show = () => { focusAfter.current = 'close'; window.motionKit?.wheel?.stop(); setOpen(true); };
  const hide = (focus: boolean) => {
    if (focus) focusAfter.current = 'open';
    window.motionKit?.wheel?.start();
    setOpen(false);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape' && openRef.current) hide(true); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" data-scrolled={scrolled ? '' : undefined} data-hidden={hiddenBar ? '' : undefined}>
      <a className="nav__brand" href="#opening" aria-label="Loud Kettle Brewing Co., back to the top">
        {" "}
        <span className="nav__word m-text-4">Loud Kettle</span>
        {" "}
        <span className="nav__sub m-text-5">Brewing Co.</span>
        {" "}
      </a>
      {" "}
      <nav aria-label="Main">
        <ul className="nav__links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#visit">
        <span className="m-btn__label">Book a table</span>
      </a>
      {" "}
      <button className="m-btn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={show}>
        <span className="m-btn__label">Menu</span>
      </button>
      {" "}
      <div className="menu" id="menu" hidden={!open} onClick={event => { if ((event.target as Element).closest('a')) hide(false); }}>
        <div className="menu__top">
          <span className="m-text-4">Loud Kettle</span>
          {" "}
          <button className="m-iconbtn menu__close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => hide(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </button>
        </div>
        <ul className="menu__links">
          {LINKS.map(link => (
            <li key={link.href}>
              <a className="m-link" href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn" href="#visit">
          <span className="m-btn__label">Book a table</span>
        </a>
      </div>
    </header>
  );
}
