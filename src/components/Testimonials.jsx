import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { testimonials, site } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

function Stars() {
  return (
    <span className="stars" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((n) => (
        <Star key={n} size={16} fill="#f59e0b" color="#f59e0b" aria-hidden="true" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  const { lang } = useSite();
  const isHi = lang === "hi";

  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="t-header">
          <Reveal>
            <p className="eyebrow">{isHi ? "सफलता की कहानियाँ" : "Testimonials"}</p>
            <h2>
              {isHi ? (
                "हमारे मरीजों और परिवारों के अनुभव"
              ) : (
                <>
                  What Our <span className="text-accent">Clients Say</span>
                </>
              )}
            </h2>
            <p className="lead">
              {isHi
                ? `${site.name}, मेरठ से स्वस्थ हुए मरीजों और उनके परिवारों की सच्ची कहानियाँ।`
                : `Real recovery stories from patients and families who chose ${site.name}, Meerut — shared here in their own words.`}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="t-rating">
            <small>{isHi ? "कुल रेटिंग" : "Overall Rating"}</small>
            <div className="t-rating__score">
              <Stars />
              <strong>4.9</strong>
            </div>
            <span>
              {isHi ? "5,200+ मरीजों की समीक्षाओं पर आधारित" : "Based on 5,200+ patient reviews"}
            </span>
          </Reveal>
        </div>

        <motion.div
          className="t-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          transition={{ staggerChildren: 0.08 }}
        >
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              className="t-review-card"
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <div className="t-review-card__stars">
                <Stars />
              </div>
              <Quote className="t-review-card__quote-icon" size={28} aria-hidden="true" />
              <blockquote>{t.text}</blockquote>
              {t.hi && (
                <p className="t-review-card__hi" lang="hi">
                  {t.hi}
                </p>
              )}
              <span className="t-review-card__badge">{t.category}</span>
              <figcaption>
                <span className="avatar" aria-hidden="true">
                  {t.name[0]}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.location}</small>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
