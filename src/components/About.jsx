import { Check, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { about, telHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

export default function About() {
  const { lang } = useSite();
  const isHi = lang === "hi";

  return (
    <section className="section" id="about">
      <div className="container about-split">
        <div>
          <SectionHeading
            center={false}
            eyebrow={isHi ? "हमारे बारे में" : "About Us"}
            title={isHi ? about.titleHi : about.title}
          />
          {about.paragraphs.map((p, i) => (
            <Reveal as="div" key={i} delay={i * 0.05}>
              <p className="body">{p}</p>
            </Reveal>
          ))}

          <Reveal className="mv">
            <div>
              <h3>{isHi ? "हमारा मिशन" : "Our Mission"}</h3>
              <p>{about.mission}</p>
            </div>
            <div>
              <h3>{isHi ? "हमारा विज़न" : "Our Vision"}</h3>
              <p>{about.vision}</p>
            </div>
          </Reveal>

          <Reveal>
            <ul className="checks">
              {about.trust.map((t) => (
                <li key={t}>
                  <Check size={18} aria-hidden="true" /> {t}
                </li>
              ))}
            </ul>
            <a href={telHref} className="btn btn--forest">
              {isHi ? "निःशुल्क परामर्श लें" : "Get Free Consultation"}
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="why-panel">
            <div className="why-panel__head">
              <h3>{about.whyPanelTitle}</h3>
              <p>{about.whyPanelSub}</p>
            </div>
            <motion.div
              className="why-panel__grid"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              transition={{ staggerChildren: 0.06 }}
            >
              {about.whyPills.map((item) => (
                <motion.div
                  key={item}
                  className="why-pill"
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                  }}
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="areas">
          <h3>{about.areas.title}</h3>
          <p>{about.areas.text}</p>
          <ul>
            {about.areas.places.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
