/** faq: questions and answers (native <details>), sticky heading on desktop */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <h2 className="m-text-2 faq__title" id="faq-title" data-8b-motion="rise" data-8b-split="lines">Ask the bar</h2>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Can I bring my dog?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Yes, inside and on the patio, as long as they're leashed and friendly. Water bowls are by the door and the biscuits live behind the bar.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Are kids allowed?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Until 8 pm, with a grown-up. We keep house root beer on tap and crayons at the host stand.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Do you serve food?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">A food truck parks outside every night we're open. You're also welcome to bring your own food or have it delivered to the bar.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Can I take beer home?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Everything on the board goes into 32 oz crowlers, sealed at the bar. Bring a clean growler and we'll fill that too.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Anything gluten-free?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">Our beers aren't, but we always pour a gluten-reduced pale and two dry ciders from an orchard friend in Butler County.</p>
        </details>
        <details className="faq__item">
          <summary className="faq__q">
            <span className="m-text-4">Can I book the whole place?</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text faq__a">The back room seats forty and the whole shed a hundred and sixty. Send the form at the bottom of the page and we'll call you within a day.</p>
        </details>
      </div>
    </section>
  );
}
