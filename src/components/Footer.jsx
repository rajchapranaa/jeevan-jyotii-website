import { Link } from "react-router-dom";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import Icon from "./Icon.jsx";
import { site, nav, programs, telHref, whatsappHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { lang } = useSite();
  const isHi = lang === "hi";
  const socials = site.socials.filter((s) => s.url);

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Link to="/" className="brand brand--light">
            <img src={site.logo} alt="" width="44" height="44" />
            <span>
              <strong>{isHi ? site.nameHi : site.name}</strong>
              <small>{isHi ? site.taglineHi : site.tagline}</small>
            </span>
          </Link>
          <p className="footer__about">
            Meerut&apos;s trusted rehabilitation &amp; de-addiction centre. 20+
            years of service, 5,200+ patients counselled with compassion and
            dignity.
          </p>
          <p className="footer__hi" lang="hi">
            {site.nameHi}
          </p>
          {socials.length > 0 && (
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <Icon name={s.icon} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h4>{isHi ? "हमारा उपचार" : "Our Treatments"}</h4>
          <ul className="footer__list">
            {programs.map((p) => (
              <li key={p.title}>
                <Link to="/#programs">
                  <span className="dot dot--blue" aria-hidden="true" />
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>{isHi ? "त्वरित लिंक" : "Quick Links"}</h4>
          <ul className="footer__list">
            {nav.map((n) => (
              <li key={n.to + n.label}>
                <Link to={n.to}>
                  <span className="dot dot--green" aria-hidden="true" />
                  {isHi ? n.labelHi : n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy">
                <span className="dot dot--green" aria-hidden="true" />
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>{isHi ? "संपर्क करें" : "Contact Us"}</h4>
          <ul>
            <li className="footer__contact-item">
              <Phone size={16} aria-hidden="true" />
              <div>
                <small>Helpline 1</small>
                <a href={telHref}>{site.phone.display}</a>
              </div>
            </li>
            <li className="footer__contact-item">
              <Phone size={16} aria-hidden="true" />
              <div>
                <small>Helpline 2</small>
                <a href={telHref}>{site.helpline2.display}</a>
              </div>
            </li>
            <li className="footer__contact-item">
              <MessageCircle size={16} aria-hidden="true" />
              <div>
                <small>WhatsApp</small>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                  {site.phone.display}
                </a>
              </div>
            </li>
            <li className="footer__contact-item">
              <MapPin size={16} aria-hidden="true" />
              <div>
                <small>Address</small>
                <span>{site.address.full}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {CURRENT_YEAR} {site.name}, Meerut. All rights reserved.
        </p>
        <Link to="/privacy">Privacy Policy</Link>
      </div>
    </footer>
  );
}
