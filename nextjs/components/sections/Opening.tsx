import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two-screen hero: headline, product photo on a brand-colour disc with three orbiting photos, then a manifesto sentence on the brand colour (demo: a pint and ingredients) (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__track" aria-hidden="true">
        <div className="op__backdrop">
          <div className="op__orbit">
            <div className="op__sat">
              <img src="https://images.unsplash.com/photo-1604587430725-41e97544d100?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aG9wcyUyMGNvbmVzfGVufDF8Mnx8fDE3OTEzOTgwNjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="" fetchPriority="low" width="4000" height="4000" />
            </div>
            <div className="op__sat">
              <img src="https://images.unsplash.com/photo-1757670919588-1fe3b3df3dfa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWFsdCUyMGdyYWlucyUyMGJyZXdpbmd8ZW58MXwyfHx8MTc5MTM5ODA4N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="" fetchPriority="low" width="3000" height="3000" />
            </div>
            <div className="op__sat">
              <img src="https://images.unsplash.com/photo-1607007372717-d777f16ab987?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2l0cnVzJTIwemVzdHxlbnwxfDJ8fHwxNzkxMzk4MDg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=110&q=60" alt="" fetchPriority="low" width="2775" height="2775" />
            </div>
          </div>
          <div className="op__disc">
            <div className="op__disc-fill" />
          </div>
        </div>
      </div>
      <div className="op__screen op__screen--1">
        <h1 className="op__title" id="opening-title">
          <span className="op__line">
            <span className="m-text-3">The kettle's loud.</span>
          </span>
          {" "}
          <span className="op__line">
            <span className="m-text-2">The beer's</span>
          </span>
          {" "}
          <span className="op__line">
            <span className="m-text-2">louder.</span>
          </span>
        </h1>
        <div className="op__stage">
          <figure className="op__pint">
            <img src="https://images.unsplash.com/photo-1601912414323-0debc2271e40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bGFnZXIlMjBiZWVyJTIwZ2xhc3N8ZW58MXwxfHx8MTc5MTM5ODA3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="A pint of amber beer on a dark bar" width="4000" height="5000" fetchPriority="high" />
          </figure>
        </div>
        <div className="op__base">
          <p className="op__label op__label--l m-text-5">Now pouring · Tap 04</p>
          <div className="op__actions">
            <a className="m-btn" href="#on-tap">
              <span className="m-btn__label">See what's pouring</span>
            </a>
            {" "}
            <a className="m-link" href="#visit">Find the taproom</a>
          </div>
          <p className="op__label op__label--r m-text-5">Static Haze · Hazy IPA 6.8%</p>
        </div>
      </div>
      <div className="op__screen op__screen--2">
        <p className="op__manifesto m-text-6">We brew seven barrels at a time in an old tram shed, in a kettle that bangs like a drum kit <span className="op__chip"><img src="https://images.unsplash.com/photo-1709010454595-1e8328c9f3c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGFyayUyMGJlZXIlMjBwb3J0ZXJ8ZW58MXwxfHx8MTc5MTM5ODE3MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" loading="lazy" width="2518" height="3777" /></span> and we pour it forty feet from the tank <span className="op__chip"><img src="https://images.unsplash.com/photo-1766589220696-4c7d1654d476?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJlZXIlMjB0YXAlMjBwb3VyaW5nfGVufDF8MXx8fDE3OTEzOTgwOTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" loading="lazy" width="2000" height="2997" /></span>. Grab a stool and act like you found us first.</p>
        <p className="op__sign m-text-5">Loud Kettle Brewing Co. · Strip District, Pittsburgh · since 2019</p>
      </div>
    </OpeningSection>
  );
}
