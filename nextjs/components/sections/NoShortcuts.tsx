import type { CSSProperties } from 'react';

/** no-shortcuts: column of four hanging tag-cards (principles or features) among floating round photos (animation: scene:tags-swing) */
export default function NoShortcuts() {
  return (
    <section id="no-shortcuts" data-8b-section="no-shortcuts" aria-labelledby="ns-title">
      <div className="ns__floats" aria-hidden="true">
        <figure className="ns__float ns__float--1" data-far="">
          <img src="https://images.unsplash.com/photo-1562957806-6fd9fe82f9a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWFsdCUyMGdyYWlucyUyMGJyZXdpbmd8ZW58MXwyfHx8MTc5MTM5ODA4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" width="3024" height="3024" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--2">
          <img src="https://images.unsplash.com/photo-1607007372648-4163d8a5204f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2l0cnVzJTIwemVzdHxlbnwxfDJ8fHwxNzkxMzk4MDg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" width="2526" height="2526" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--3">
          <img src="https://images.unsplash.com/photo-1790434969679-c4c6879acb0c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFybGV5JTIwZ3JhaW58ZW58MXwyfHx8MTc5MTM5ODA2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" width="3456" height="3456" alt="" loading="lazy" />
        </figure>
        <figure className="ns__float ns__float--4" data-far="">
          <img src="https://images.unsplash.com/photo-1708884867025-9a9b3ebb6b16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2l0cnVzJTIwemVzdHxlbnwxfDJ8fHwxNzkxMzk4MDg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" width="4200" height="4199" alt="" loading="lazy" />
        </figure>
      </div>
      <h2 className="ns__title m-text-2" id="ns-title">Four things that never go in the kettle</h2>
      <ul className="ns__list" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "-22deg", '--no-shortcuts-li-ns-card-rotate-to': "-2deg", '--no-shortcuts-li-ns-card-rotate-from-m': "-13deg" } as CSSProperties}>
          <p className="m-tag">No syrup shortcuts</p>
          <div className="m-surface ns__body">
            <p className="m-text">Grain gets milled here at six in the morning and mashed by hand. The spent grain goes to a pig farm up the Allegheny, and the pigs have opinions.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "23deg", '--no-shortcuts-li-ns-card-rotate-to': "3deg", '--no-shortcuts-li-ns-card-rotate-from-m': "14deg" } as CSSProperties}>
          <p className="m-tag">No rushed lagers</p>
          <div className="m-surface ns__body">
            <p className="m-text">Our lagers sit near freezing for six weeks. A bigger brewery would call that wasted tank space. We call it the reason they taste this clean.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "-23.5deg", '--no-shortcuts-li-ns-card-rotate-to': "-3.5deg", '--no-shortcuts-li-ns-card-rotate-from-m': "-14.5deg" } as CSSProperties}>
          <p className="m-tag">No stale hops</p>
          <div className="m-surface ns__body">
            <p className="m-text">Hops arrive vacuum-sealed and get used inside the month. Anything older goes home with the staff, who are not complaining.</p>
          </div>
        </li>
        <li className="ns__card" style={{ '--no-shortcuts-li-ns-card-rotate-from': "22deg", '--no-shortcuts-li-ns-card-rotate-to': "2deg", '--no-shortcuts-li-ns-card-rotate-from-m': "13deg" } as CSSProperties}>
          <p className="m-tag">No filtered-to-death</p>
          <div className="m-surface ns__body">
            <p className="m-text">We filter enough to be bright, never enough to be boring. If it tastes like a press release, it doesn't leave the tank.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
