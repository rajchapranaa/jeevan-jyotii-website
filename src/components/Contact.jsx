import { useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Navigation } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import {
  site,
  telHref,
  whatsappHref,
  mapsEmbed,
  mapsDirections,
  contactForm,
} from "../data/site.js";

const PHONE_RE = /^(\+91[\s-]?)?[6-9]\d{9}$/;

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!PHONE_RE.test(v.phone.trim()))
    e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (v.message.length > 1000)
    e.message = "Message is too long (max 1000 characters).";
  return e;
}

export default function Contact() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(ev) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({
        type: "error",
        text: "Please correct the highlighted fields.",
      });
      return;
    }
    if (data.website) return; // honeypot

    if (!site.contactEndpoint) {
      const msg = `Hello, my name is ${data.name}. Phone: ${data.phone}.${data.city ? ` City: ${data.city}.` : ""}${data.type ? ` Concern: ${data.type}.` : ""}${data.message ? ` ${data.message}` : ""}`;
      window.open(whatsappHref(msg), "_blank", "noopener");
      setStatus({
        type: "info",
        text: "WhatsApp has opened with your details. Your request is only sent once you press send there. You can also call us directly.",
      });
      return;
    }

    try {
      setBusy(true);
      const r = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error("Request failed");
      setStatus({
        type: "success",
        text: "Thank you. Your request has been received. A counsellor will contact you.",
      });
      form.reset();
    } catch {
      setStatus({
        type: "error",
        text: `We could not send your request. Please call ${site.phone.display} or use WhatsApp.`,
      });
    } finally {
      setBusy(false);
    }
  }

  const field = (name) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `err-${name}` : undefined,
  });

  return (
    <section className="section section--forest" id="contact">
      <div className="container">
        <SectionHeading
          light
          eyebrow="Contact Us"
          title="You don't have to face this alone"
          text="Consultation is free and confidential. Reach out in whichever way feels easiest."
        />

        <div className="contact">
          <Reveal className="contact__info">
            <a href={telHref} className="ci">
              <Phone aria-hidden="true" />
              <span>
                <small>Helpline</small>
                {site.phone.display}
              </span>
            </a>
            <a
              href={whatsappHref()}
              className="ci"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle aria-hidden="true" />
              <span>
                <small>WhatsApp</small>
                {site.phone.display}
              </span>
            </a>
            {site.email && (
              <a href={`mailto:${site.email}`} className="ci">
                <Mail aria-hidden="true" />
                <span>
                  <small>Email</small>
                  {site.email}
                </span>
              </a>
            )}
            <div className="ci">
              <MapPin aria-hidden="true" />
              <span>
                <small>Address</small>
                {site.address.full}
              </span>
            </div>
            <a
              href={mapsDirections}
              className="btn btn--gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation size={18} aria-hidden="true" /> Get Directions
            </a>
            <iframe
              title="Map showing the centre location"
              src={mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>

          <Reveal className="contact__form" delay={0.1}>
            <form onSubmit={onSubmit} noValidate>
              <h3>Free consultation request</h3>
              <p className="muted">
                Share your details and we will help you take the next step.
              </p>

              <label htmlFor="name">Your name *</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                placeholder="Full name"
                {...field("name")}
              />
              {errors.name && (
                <span className="err" id="err-name">
                  {errors.name}
                </span>
              )}

              <label htmlFor="phone">Phone number *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 XXXXX XXXXX"
                {...field("phone")}
              />
              {errors.phone && (
                <span className="err" id="err-phone">
                  {errors.phone}
                </span>
              )}

              <div className="row">
                <div>
                  <label htmlFor="city">City</label>
                  <input
                    id="city"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Your city"
                  />
                </div>
                <div>
                  <label htmlFor="type">Concern</label>
                  <select id="type" name="type" defaultValue="">
                    <option value="">Select type</option>
                    {contactForm.addictionTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <label htmlFor="message">Message (optional)</label>
              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us a little about the situation…"
                {...field("message")}
              />
              {errors.message && (
                <span className="err" id="err-message">
                  {errors.message}
                </span>
              )}

              <input
                className="hp"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
              />

              <button className="btn btn--gold btn--block" disabled={busy}>
                {busy
                  ? "Sending…"
                  : site.contactEndpoint
                    ? "Send Message"
                    : "Continue on WhatsApp"}
              </button>
              <p className="muted small">
                🔒 Your details are kept confidential.
              </p>

              <div
                className={`status status--${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.text}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
