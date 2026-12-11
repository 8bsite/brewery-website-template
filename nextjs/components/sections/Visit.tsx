import { FormStatus, StatusForm } from '@/components/ui/StatusForm';

/** visit: contact: photo of the venue, address, hours, phone and email cards, and a booking request form (placeholders) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="vi-title">
      <h2 className="vi__title" id="vi-title" data-8b-motion="rise" data-8b-split="lines"><span className="m-text-3">Come</span> <span className="m-text-2">thirsty</span></h2>
      <div className="vi__grid">
        <figure className="vi__photo">
          <img src="https://images.unsplash.com/photo-1677156403423-da8e142d80ee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJpY2slMjB3YXJlaG91c2UlMjBleHRlcmlvciUyMG5pZ2h0fGVufDF8MHx8fDE3OTEzOTgwOTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=970&q=60" width="5184" height="3888" alt="An old brick depot building with wall lamps lit at night" loading="lazy" />
        </figure>
        <ul className="vi__facts" data-8b-items=":scope > li">
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Find us</p>
            <div className="m-surface vi__body">
              <address className="m-text">The Old Tram Shed<br />412 Foundry Lane<br />Pittsburgh, PA 15222</address>
              {" "}
              <a data-8b-placeholder="map" className="m-link" href="https://maps.google.com/?q=412+Foundry+Lane+Pittsburgh+PA">Directions</a>
            </div>
          </li>
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Hours</p>
            <div className="m-surface vi__body">
              <dl className="m-text vi__hours">
                <div>
                  <dt>Mon–Thu</dt>
                  <dd>3–11 pm</dd>
                </div>
                <div>
                  <dt>Friday</dt>
                  <dd>3 pm–1 am</dd>
                </div>
                <div>
                  <dt>Saturday</dt>
                  <dd>12 pm–1 am</dd>
                </div>
                <div>
                  <dt>Sunday</dt>
                  <dd>12–9 pm</dd>
                </div>
              </dl>
            </div>
          </li>
          <li className="vi__fact" data-8b-motion="hang">
            <p className="m-tag">Call or write</p>
            <div className="m-surface vi__body">
              <p className="m-text">
                <a data-8b-placeholder="phone" href="tel:+14120000000">(412) 000-0000</a>
                <br />
                <a data-8b-placeholder="email" href="mailto:hello@loudkettle.example">hello@loudkettle.example</a>
              </p>
            </div>
          </li>
        </ul>
        <StatusForm data-8b-placeholder="form" className="vi__form m-surface" action="#" method="post" noValidate data-sent="Thanks! We'll call you within a day to sort out the details." data-invalid="Please fill in your name, a valid email and a date.">
          <h3 className="m-tag vi__form-tag">Book the back room</h3>
          <div className="vi__fields">
            <label className="vi__field">
              <span className="m-text-5">Name</span>
              <input className="m-field" type="text" name="name" autoComplete="name" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Email</span>
              <input className="m-field" type="email" name="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Date</span>
              <input className="m-field" type="date" name="date" required />
            </label>
            {" "}
            <label className="vi__field">
              <span className="m-text-5">Guests</span>
              {" "}
              <select className="m-field" name="guests">
                {" "}
                <option>10–20</option>
                {" "}
                <option>20–40</option>
                {" "}
                <option>The whole shed</option>
                {" "}
              </select>
              {" "}
            </label>
            {" "}
            <label className="vi__field vi__field--wide">
              <span className="m-text-5">Anything else</span>
              <textarea className="m-field" name="notes" rows={3} placeholder="Birthday, leaving do, a very serious board meeting" />
            </label>
          </div>
          <div className="vi__send">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Send the request</span>
            </button>
            {" "}
            <FormStatus className="m-text vi__status" />
          </div>
        </StatusForm>
      </div>
    </section>
  );
}
