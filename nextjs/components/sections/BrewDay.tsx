/** brew-day: five numbered process steps that turn on a big wheel as you scroll (demo: brew day from grain to glass) (animation: scene:wheel) */
export default function BrewDay() {
  return (
    <section id="brew-day" data-8b-section="brew-day" aria-labelledby="bd-title">
      <div className="bd__stage">
        <h2 className="bd__title" id="bd-title">
          <span className="sr-only">From grain to glass</span>
          {" "}
          <svg className="bd__arc" viewBox="0 0 1000 200" aria-hidden="true">
            <path id="bd-arc-path" d="M 30 196 Q 500 -40 970 196" fill="none" />
            <text className="m-text-2">
              <textPath href="#bd-arc-path" startOffset="50%" textAnchor="middle">From grain to glass</textPath>
            </text>
          </svg>
        </h2>
        <div className="bd__rim" aria-hidden="true" />
        <ol className="bd__wheel" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">01</p>
            <h3 className="m-tag bd__tag">Mill and mash</h3>
            <p className="m-text bd__text">Four hundred pounds of grain cracked at 6 am and stirred into hot water by someone holding a paddle and a coffee.</p>
            {" "}
            <img className="bd__photo" src="https://images.unsplash.com/photo-1694724966656-8b8c018090dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJyZXdlcnklMjBtYXNoJTIwdHVufGVufDF8MHx8fDE3OTEzOTgwODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" width="4896" height="3264" alt="Crushed grain soaking in an open wooden mash vessel" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">02</p>
            <h3 className="m-tag bd__tag">The loud boil</h3>
            <p className="m-text bd__text">Ninety minutes at a rolling boil. The kettle rattles its lid, hops go in three times, and the street smells like toast and pine.</p>
            {" "}
            <img className="bd__photo" src="https://images.unsplash.com/photo-1573730037815-baace9b29fce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YnJld2luZyUyMGtldHRsZSUyMHN0ZWFtfGVufDF8MXx8fDE3OTEzOTgwOTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" width="3024" height="4032" alt="Copper brewing kettles in a brewhouse" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">03</p>
            <h3 className="m-tag bd__tag">Slow ferment</h3>
            <p className="m-text bd__text">Yeast does the real work for two weeks in steel tanks named after retired tram drivers. We check the temperature and say thanks.</p>
            {" "}
            <img className="bd__photo" src="https://images.unsplash.com/photo-1532634786-c8f8c46a0062?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnJld2VyeSUyMG1hc2glMjB0dW58ZW58MXwwfHx8MTc5MTM5ODA4OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=350&q=60" width="7952" height="5304" alt="Stainless steel fermentation tanks in a row" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">04</p>
            <h3 className="m-tag bd__tag">Cold rest</h3>
            <p className="m-text bd__text">Everything rests cold until it's bright and calm. Lagers get six weeks of it; the hazy stuff gets three days and a pep talk.</p>
            {" "}
            <img className="bd__photo" src="https://images.unsplash.com/photo-1695369211855-b45c6f903d96?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGJyZXdlcnklMjBtYXNoJTIwdHVufGVufDF8MHx8fDE3OTEzOTgwODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="3957" height="2968" alt="A brewery cellar filled with conditioning tanks" loading="lazy" />
          </li>
          <li className="bd__station">
            <p className="m-text-3 bd__num" aria-hidden="true">05</p>
            <h3 className="m-tag bd__tag">Tank to tap</h3>
            <p className="m-text bd__text">Bright tanks feed the taps through forty feet of chilled line. Nothing is bottled, trucked or warmed up before it hits your glass.</p>
            {" "}
            <img className="bd__photo" src="https://images.unsplash.com/photo-1744481417845-a1576455b5a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmVlciUyMHRhcCUyMHBvdXJpbmd8ZW58MXwxfHx8MTc5MTM5ODA5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" width="5464" height="8192" alt="A bartender pouring beer from a tap into a glass" loading="lazy" />
          </li>
        </ol>
      </div>
    </section>
  );
}
