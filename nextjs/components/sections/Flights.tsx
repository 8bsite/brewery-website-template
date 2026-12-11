'use client';

import { Fragment, useState, type CSSProperties } from 'react';

const BEERS = [
  { name: 'Porch Crusher', meta: 'Pale ale · 5.2%', color: 'var(--color-5)' },
  { name: 'Static Haze', meta: 'Hazy IPA · 6.8%', color: 'var(--color-4)' },
  { name: 'Red Siren', meta: 'Irish red · 5.6%', color: 'var(--color-6)' },
  { name: 'Peach Feedback', meta: 'Peach sour · 4.9%', color: 'var(--color-7)' },
  { name: 'Night Shift', meta: 'Oatmeal stout · 7.4%', color: 'var(--color-1)' },
  { name: 'Tram Shed Lager', meta: 'Helles · 4.6%', color: 'var(--color-2)' }
];

type Pick = { name: string; color: string } | null;

const LABEL_EMPTY = 'Slot {n}, empty';
const LABEL_FILLED = 'Slot {n}: {beer}. Remove it';
const EMPTY = 'Nothing poured yet.';
const COUNT = '{n} of 4 picked';
const FULL = 'All four slots are full. Tap a slot to swap a beer out.';
const SAVED = 'Saved. Show the bar: {list}.';

/** flights: interactive picker: choose four items into round slots, then save (demo: a beer flight) */
export default function Flights() {
  const [picks, setPicks] = useState<Pick[]>([null, null, null, null]);
  const [status, setStatus] = useState('');
  const chosen = picks.filter((pick): pick is NonNullable<Pick> => Boolean(pick));

  const choose = (beer: (typeof BEERS)[number], chip: HTMLElement) => {
    const free = picks.indexOf(null);
    if (free < 0) { setStatus(FULL); return; }
    const color = getComputedStyle(chip).getPropertyValue('--fl-c').trim();
    setPicks(picks.map((pick, i) => (i === free ? { name: beer.name, color } : pick)));
    setStatus('');
  };
  const clear = (index: number) => {
    if (!picks[index]) return;
    setPicks(picks.map((pick, i) => (i === index ? null : pick)));
    setStatus('');
  };

  return (
    <section id="flights" data-8b-section="flights" aria-labelledby="fl-title">
      <div className="fl__intro">
        <h2 className="fl__title" id="fl-title" data-8b-motion="rise" data-8b-split="lines"><span className="m-text-2">Build </span><span className="m-text-2">a </span><span className="m-text-2">flight</span> <span className="m-text-3">of </span><span className="m-text-3">four.</span> <span className="m-text-2">$14</span></h2>
        <p className="m-text fl__lede">Four five-ounce pours, your pick of whatever's on. Tap a beer to drop it in the next empty slot, tap a slot to send it back, then show the bar.</p>
        <ul className="fl__chips" data-8b-items=":scope > li">
          {BEERS.map(beer => (
            <li key={beer.name}>
              <button className="fl__chip" type="button" style={{ '--fl-c': beer.color } as CSSProperties} onClick={event => choose(beer, event.currentTarget)}>
                <span className="fl__swatch" aria-hidden="true" />
                <span className="m-text-4 fl__name">{beer.name}</span>
                <span className="m-text-5 fl__meta">{beer.meta}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="fl__panel">
        <p className="m-text-4 fl__panel-title">Your flight</p>
        <div className="fl__slots" data-label-empty={LABEL_EMPTY} data-label-filled={LABEL_FILLED}>
          {picks.map((pick, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <button
                className="fl__slot"
                type="button"
                data-filled={pick ? '' : undefined}
                style={pick ? ({ '--fl-c': pick.color } as CSSProperties) : undefined}
                aria-label={(pick ? LABEL_FILLED.replace('{beer}', pick.name) : LABEL_EMPTY).replace('{n}', String(i + 1))}
                onClick={() => clear(i)}
              >
                <span className="m-text-5" aria-hidden="true">{i + 1}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <p className="m-text fl__summary" data-empty={EMPTY}>{chosen.length ? chosen.map(pick => pick.name).join(' · ') : EMPTY}</p>
        <p className="m-text-5 fl__count" data-template={COUNT}>{COUNT.replace('{n}', String(chosen.length))}</p>
        {" "}
        <button className="m-btn fl__save" type="button" disabled={chosen.length < picks.length} onClick={() => setStatus(SAVED.replace('{list}', chosen.map(pick => pick.name).join(', ')))}>
          <span className="m-btn__label">Save my flight</span>
        </button>
        {" "}
        <p className="m-text fl__status" role="status" aria-live="polite" data-full={FULL} data-saved={SAVED}>{status}</p>
      </div>
    </section>
  );
}
