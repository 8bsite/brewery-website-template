import type { CSSProperties } from 'react';

/** overheard: testimonials: giant outlined word and a slow scrolling row of six quotes on tag-cards (animation: scene:wave) */
export default function Overheard() {
  return (
    <section id="overheard" data-8b-section="overheard" aria-labelledby="oh-title">
      <h2 className="m-text-3 oh__title" id="oh-title" style={{ '--len': "9" } as CSSProperties} data-8b-split="chars">Overheard</h2>
      <p className="m-text-6 oh__lede">Things said at the bar, written down by the bartenders, printed here with permission and a free pint.</p>
      <div className="oh__row">
        <ul className="oh__track" data-8b-items=":scope > li">
          <li className="oh__quote">
            <p className="m-tag">Dana, Thursdays</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“I came in for one Static Haze. That was in March.”</p>
            </blockquote>
          </li>
          <li className="oh__quote">
            <p className="m-tag">Marcus, table six</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“The stout tastes like the best breakfast I've never had. Is it too early? It's 4 pm. Fine.”</p>
            </blockquote>
          </li>
          <li className="oh__quote">
            <p className="m-tag">Priya, first visit</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“My dog got a biscuit before I got a menu, and honestly that's the right order.”</p>
            </blockquote>
          </li>
          <li className="oh__quote">
            <p className="m-tag">Joe, retired tram driver</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“I drove the 47 out of this shed for thirty years. It never smelled this good.”</p>
            </blockquote>
          </li>
          <li className="oh__quote">
            <p className="m-tag">Lena, quiz champion</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“We lost the bridges round and won the night. Peach Feedback is a performance enhancer.”</p>
            </blockquote>
          </li>
          <li className="oh__quote">
            <p className="m-tag">Sam, bartender</p>
            <blockquote className="m-surface oh__body">
              <p className="m-text">“Yes, the kettle is always that loud. No, we can't turn it down. Yes, I've asked.”</p>
            </blockquote>
          </li>
        </ul>
      </div>
    </section>
  );
}
