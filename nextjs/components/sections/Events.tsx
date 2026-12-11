/** events: list of dated events as ticket rows: date stub, title, text, price and time (animation: scene:deal) */
export default function Events() {
  return (
    <section id="events" data-8b-section="events" aria-labelledby="ev-title">
      <h2 className="ev__title" id="ev-title"><span className="m-text-2">Loud</span> <span className="m-text-3">nights</span></h2>
      <ol className="ev__list" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">Thu 15</span>
            <span className="m-text-5">October</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Quiz night, but loud</h3>
            <p className="m-text">Teams of six, eight rounds, one round entirely about Pittsburgh bridges. The winners drink free for the night.</p>
          </div>
          <p className="m-text-5 ev__price">Free · 7 pm</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">Sat 17</span>
            <span className="m-text-5">October</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Release day: Peach Feedback</h3>
            <p className="m-text">The first cans of our peach sour. Doors at noon, four-packs until they're gone, one per person in the line.</p>
          </div>
          <p className="m-text-5 ev__price">Free · 12 pm</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">Fri 23</span>
            <span className="m-text-5">October</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Live: The Allegheny Rattlers</h3>
            <p className="m-text">Three-piece bluegrass with no amplifiers and a lot of stomping. The kettle sits this one out.</p>
          </div>
          <p className="m-text-5 ev__price">$10 · 8 pm</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">Sun 25</span>
            <span className="m-text-5">October</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Brew day open house</h3>
            <p className="m-text">Watch a mash-in, taste straight from the tanks and ask the brewers anything. A flight is included.</p>
          </div>
          <p className="m-text-5 ev__price">$18 · 11 am</p>
        </li>
        <li className="ev__row m-surface">
          <p className="ev__date">
            <span className="m-text-4 ev__day">Sat 31</span>
            <span className="m-text-5">October</span>
          </p>
          <div className="ev__main">
            <h3 className="m-text-4">Costumes and dark beers</h3>
            <p className="m-text">Night Shift on nitro, a smoked porter from the back tank and a prize for the best costume that still fits on a bar stool.</p>
          </div>
          <p className="m-text-5 ev__price">Free · 7 pm</p>
        </li>
      </ol>
    </section>
  );
}
