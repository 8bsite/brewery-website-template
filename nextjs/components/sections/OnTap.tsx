import type { CSSProperties } from 'react';

/** on-tap: giant outlined word over five product cards in a staircase, each in its own colour (demo: the beers on tap) (animation: scene:pour-steps) */
export default function OnTap() {
  return (
    <section id="on-tap" data-8b-section="on-tap" aria-labelledby="tap-title">
      <h2 className="tap__title" id="tap-title"><span className="m-text-2 tap__small">What's</span> <span className="m-text-3 tap__big" style={{ '--len': "7" } as CSSProperties}>pouring</span></h2>
      <ul className="tap__stairs" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="tap__card tap__card--1">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Porch Crusher</h3>
          <p className="m-text-5 tap__style">Pale ale · 5.2%</p>
          {" "}
          <img className="tap__photo" src="https://images.unsplash.com/photo-1664216604773-d29b6d64d1e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aGF6eSUyMGlwYSUyMGdsYXNzfGVufDF8MXx8fDE3OTEzOTgwNjh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" width="4000" height="6000" alt="A pint of golden pale ale on a dark bar" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Orange peel, cracker malt, gone before the brats come off the grill.</p>
          <p className="m-text-5 tap__price">
            <span>Pint $7</span>
            <span>Half $4</span>
          </p>
        </li>
        <li className="tap__card tap__card--2">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Static Haze</h3>
          <p className="m-text-5 tap__style">Hazy IPA · 6.8%</p>
          {" "}
          <img className="tap__photo" src="https://images.unsplash.com/photo-1644085159560-8b6745fc8b60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c291ciUyMGJlZXIlMjBnbGFzc3xlbnwxfDF8fHwxNzkxMzk4MDcxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" width="4121" height="5511" alt="A tulip glass of cloudy hazy IPA with a thick head" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Soft as a pillow, loud as the jukebox. Mango, pine and a little feedback.</p>
          <p className="m-text-5 tap__price">
            <span>Pint $8</span>
            <span>Half $5</span>
          </p>
        </li>
        <li className="tap__card tap__card--3">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Red Siren</h3>
          <p className="m-text-5 tap__style">Irish red · 5.6%</p>
          {" "}
          <img className="tap__photo" src="https://images.unsplash.com/photo-1597930715511-bc6248bba27b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNvdXIlMjBiZWVyJTIwZ2xhc3N8ZW58MXwxfHx8MTc5MTM5ODA3MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" width="4972" height="7458" alt="A ruby-red ale in a tulip glass on a bar" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Toffee, toast and a dry finish that calls you back for one more.</p>
          <p className="m-text-5 tap__price">
            <span>Pint $7</span>
            <span>Half $4</span>
          </p>
        </li>
        <li className="tap__card tap__card--4">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Peach Feedback</h3>
          <p className="m-text-5 tap__style">Peach sour · 4.9%</p>
          {" "}
          <img className="tap__photo" src="https://images.unsplash.com/photo-1592149598903-67e5ee96fe97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNvdXIlMjBiZWVyJTIwZ2xhc3N8ZW58MXwxfHx8MTc5MTM5ODA3MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" width="4160" height="6240" alt="A hand holding a glass of golden peach sour against warm lights" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Two hundred pounds of Georgia peaches per batch. Tart, juicy, slightly unhinged.</p>
          <p className="m-text-5 tap__price">
            <span>Pint $8</span>
            <span>Half $5</span>
          </p>
        </li>
        <li className="tap__card tap__card--5">
          <div className="tap__fill" aria-hidden="true" />
          <h3 className="m-text-4 tap__name">Night Shift</h3>
          <p className="m-text-5 tap__style">Oatmeal stout · 7.4%</p>
          {" "}
          <img className="tap__photo" src="https://images.unsplash.com/photo-1695605302563-d3d640811f7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZGFyayUyMGJlZXIlMjBwb3J0ZXJ8ZW58MXwxfHx8MTc5MTM5ODE3MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" width="3151" height="4726" alt="A dark stout in a stemmed glass on a wooden bar" loading="lazy" />
          {" "}
          <p className="m-text tap__note">Cold brew, cocoa nibs, oats. Poured on nitro, best after dark.</p>
          <p className="m-text-5 tap__price">
            <span>Pint $8</span>
            <span>Half $5</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
