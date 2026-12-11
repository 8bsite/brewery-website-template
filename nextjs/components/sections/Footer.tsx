import type { CSSProperties } from 'react';
import { FormStatus, StatusForm } from '@/components/ui/StatusForm';

/** footer: width-filling outlined wordmark, links, newsletter signup, social icons, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-text-3 ft__word" style={{ '--len': "11" } as CSSProperties}>Loud Kettle</p>
      <div className="ft__grid">
        <nav className="ft__cell ft__links" aria-label="Footer">
          <ul>
            <li>
              <a className="m-link" href="#on-tap">On tap</a>
            </li>
            <li>
              <a className="m-link" href="#flights">Flights</a>
            </li>
            <li>
              <a className="m-link" href="#brew-day">Brew day</a>
            </li>
            <li>
              <a className="m-link" href="#taproom">Taproom</a>
            </li>
            <li>
              <a className="m-link" href="#events">Events</a>
            </li>
            <li>
              <a className="m-link" href="#faq">FAQ</a>
            </li>
            <li>
              <a className="m-link" href="#visit">Visit</a>
            </li>
          </ul>
        </nav>
        <StatusForm data-8b-placeholder="form" className="ft__cell ft__club" action="#" method="post" noValidate data-sent="You're in. The first email lands on the next release day." data-invalid="That email doesn't look right.">
          <h2 className="m-text-4">Join the Kettle Club</h2>
          <p className="m-text ft__note">New releases, can drops and the odd free pint. One email a month, never more.</p>
          <div className="ft__field">
            <label className="sr-only" htmlFor="club-email">Email</label>
            {" "}
            <input className="m-field" type="email" id="club-email" name="email" autoComplete="email" placeholder="Your email" required />
            {" "}
            <button className="m-iconbtn" type="submit" aria-label="Join the Kettle Club">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
          </div>
          <FormStatus className="m-text-5 ft__status" />
        </StatusForm>
        <div className="ft__cell ft__social">
          <a data-8b-placeholder="social" className="m-iconbtn" href="https://www.instagram.com/" aria-label="Loud Kettle on Instagram">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" fill="none" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" fill="none" />
              <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
            </svg>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-iconbtn" href="https://www.facebook.com/" aria-label="Loud Kettle on Facebook">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M14 21v-8h2.7l.4-3.2H14V7.8c0-.9.3-1.6 1.6-1.6h1.6V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.4H8v3.2h2.8v8H14z" fill="currentColor" />
            </svg>
          </a>
        </div>
      </div>
      <div className="ft__base">
        <p className="m-text-5">© 2026 Loud Kettle Brewing Co. · 412 Foundry Lane, Pittsburgh · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-5">Drink like a regular, get home like a sensible one.</p>
      </div>
    </footer>
  );
}
