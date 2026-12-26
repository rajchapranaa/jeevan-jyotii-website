import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, Phone, Moon, Sun, ShieldCheck } from "lucide-react";
import { site, nav, telHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, theme, toggleTheme } = useSite();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="nav-wrap">
      <motion.div
        className="scroll-progress"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div className="topbar">
        <div className="container topbar__inner">
          <a href={telHref} className="topbar__phone">
            <Phone size={13} aria-hidden="true" /> {site.phone.display}
          </a>
          <span className="topbar__badge">
            <ShieldCheck size={14} aria-hidden="true" />
            {lang === "hi" ? site.helplineNoteHi : site.helplineNote}
          </span>
        </div>
      </div>

      <header className={`nav ${scrolled || open ? "nav--solid" : ""}`}>
        <div className="container nav__bar">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <img src={site.logo} alt="Jeevan Jyotii Foundation logo" width="66" height="66" />
            <span>
              <strong>{lang === "hi" ? site.nameHi : site.name}</strong>
              <small>{lang === "hi" ? site.taglineHi : site.tagline}</small>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Main">
            {nav.map((n) => (
              <Link key={n.to + n.label} to={n.to}>
                {lang === "hi" ? n.labelHi : n.label}
              </Link>
            ))}
          </nav>

          <div className="nav__actions">
            <a href={telHref} className="btn btn--gold">
              <Phone size={16} aria-hidden="true" />
              {lang === "hi" ? "कॉल करें" : "Call Now"}
            </a>

            <div className="lang-pill" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === "en" ? "is-active" : ""}
                onClick={() => setLang("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === "hi" ? "is-active" : ""}
                onClick={() => setLang("hi")}
              >
                हिं
              </button>
            </div>

            <button
              type="button"
              className="theme-btn"
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              className="nav__mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <nav className="container" aria-label="Mobile">
                {nav.map((n) => (
                  <Link
                    key={n.to + n.label}
                    to={n.to}
                    onClick={() => setOpen(false)}
                  >
                    {lang === "hi" ? n.labelHi : n.label}
                  </Link>
                ))}
                <div className="nav__mobile__controls">
                  <div className="lang-pill" role="group" aria-label="Language">
                    <button
                      type="button"
                      className={lang === "en" ? "is-active" : ""}
                      onClick={() => setLang("en")}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      className={lang === "hi" ? "is-active" : ""}
                      onClick={() => setLang("hi")}
                    >
                      हिं
                    </button>
                  </div>
                  <button
                    type="button"
                    className="theme-btn"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                  >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                </div>
                <a
                  href={telHref}
                  className="btn btn--gold btn--block"
                  onClick={() => setOpen(false)}
                >
                  <Phone size={18} aria-hidden="true" />{" "}
                  {lang === "hi" ? "निःशुल्क कॉल करें" : "Call Now"}:{" "}
                  {site.phone.display}
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
