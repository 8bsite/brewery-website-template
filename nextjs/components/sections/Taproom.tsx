/** taproom: the venue: heading, lead, one wide and two small photos, three fact cards (demo: hours, dogs, food truck) */
export default function Taproom() {
  return (
    <section id="taproom" data-8b-section="taproom" aria-labelledby="tr-title">
      <div className="tr__head">
        <h2 className="m-text-2 tr__title" id="tr-title" data-8b-motion="rise" data-8b-split="lines">The tram shed</h2>
        <p className="m-text-6 tr__lede">Forty feet of bar, sixteen taps and long tables built from the depot's old floorboards. Bring friends, bring the dog, bring an appetite for whatever truck parked outside tonight.</p>
      </div>
      <div className="tr__photos">
        <figure className="tr__main">
          <img src="https://images.unsplash.com/photo-1720694924759-2a2daaa98987?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGFwcm9vbSUyMGJhciUyMGludGVyaW9yfGVufDF8MHx8fDE3OTEzOTgwOTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1340&q=60" width="8039" height="5359" alt="A long wooden bar with stools under warm pendant lights" loading="lazy" />
        </figure>
        <figure className="tr__side tr__side--1">
          <img src="https://images.unsplash.com/photo-1569937755861-22f34e3ce88f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnJld2VyeSUyMHRhcHJvb20lMjBwZW9wbGV8ZW58MXwwfHx8MTc5MTM5ODA5NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" width="6720" height="4480" alt="Friends laughing over pints at a taproom table" loading="lazy" />
        </figure>
        <figure className="tr__side tr__side--2">
          <img src="https://images.unsplash.com/photo-1649798510566-4a52cd4fe463?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJld2VyeSUyMHRhcHJvb20lMjBwZW9wbGV8ZW58MXwwfHx8MTc5MTM5ODA5NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" width="6720" height="4480" alt="A tasting flight on a wooden table between friends" loading="lazy" />
        </figure>
        <ul className="tr__facts" data-8b-items=":scope > li">
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">Open seven days</p>
            <div className="m-surface tr__body">
              <p className="m-text">From 3 pm on weekdays and noon at weekends. Last call is called loudly, so nobody misses it.</p>
            </div>
          </li>
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">Dogs welcome</p>
            <div className="m-surface tr__body">
              <p className="m-text">Water bowls at the door, biscuits behind the bar. Cats are also welcome, but they never come.</p>
            </div>
          </li>
          <li className="tr__fact" data-8b-motion="hang">
            <p className="m-tag">Food truck nightly</p>
            <div className="m-surface tr__body">
              <p className="m-text">Tacos Tuesday to Thursday, smash burgers Friday to Sunday. You can also bring your own.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
