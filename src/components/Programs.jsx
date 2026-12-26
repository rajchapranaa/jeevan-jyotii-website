import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Icon from "./Icon.jsx";
import { programs, programsNote, whatsappHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

export default function Programs() {
  const { lang } = useSite();
  const isHi = lang === "hi";

  return (
    <section className="section section--beige" id="programs">
      <div className="container">
        <SectionHeading
          eyebrow={isHi ? "हमारा उपचार" : "Our Treatment"}
          title={
            isHi
              ? "मेरठ में हर प्रकार की लत का विशेषज्ञ उपचार"
              : "De-Addiction & Rehabilitation Programs in Meerut"
          }
          text={
            isHi
              ? "व्यक्तिगत मूल्यांकन और पूरे परिवार के सहयोग के साथ चरणबद्ध उपचार।"
              : "Personalised assessment and structured, step-by-step care, with support for the whole family."
          }
        />
        <motion.div
          className="grid grid--3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.06 }}
        >
          {programs.map((p, idx) => (
            <motion.article
              key={p.title}
              className="t-card"
              variants={{
                hidden: { opacity: 1, y: 14 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <div className="t-card__top">
                <span className="t-card__icon" aria-hidden="true">
                  <Icon name={p.icon} size={22} />
                </span>
                <span className="t-card__num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3>{p.title}</h3>
              <p className="t-card__hi" lang="hi">
                {p.hi}
              </p>
              <p>{p.text}</p>
              <a
                className="t-card__link"
                href={whatsappHref(`Hello, I want to know about ${p.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {isHi ? "उपचार की जानकारी लें" : "Get Treatment"}{" "}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </motion.article>
          ))}
        </motion.div>
        <p className="note">{programsNote}</p>
      </div>
    </section>
  );
}
