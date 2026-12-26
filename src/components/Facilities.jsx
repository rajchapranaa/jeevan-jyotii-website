import { motion } from "framer-motion";
import { Check, Home, Trees, HeartPulse, Tv, Utensils, Sun } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { facilities, facilityChecklist } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

const ICONS = [Home, Trees, HeartPulse, Tv, Utensils, Sun];

export default function Facilities() {
  const { lang } = useSite();
  const isHi = lang === "hi";

  return (
    <section className="section" id="facilities">
      <div className="container">
        <SectionHeading
          eyebrow={isHi ? "सुविधाएँ" : "Facilities"}
          title={isHi ? "स्वास्थ्य लाभ में सहायक आरामदायक सुविधाएँ" : "Comfort that supports healing"}
          text={
            isHi
              ? "आपको केवल अपने कपड़े और व्यक्तिगत सामान लाना है। बाकी सभी व्यवस्थाएँ केंद्र में उपलब्ध हैं।"
              : "You only need to carry your clothes and personal care items. The rest is taken care of."
          }
        />
        <motion.div
          className="grid grid--3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ staggerChildren: 0.07 }}
        >
          {facilities.map((f, i) => {
            const IconComp = ICONS[i % ICONS.length];
            return (
              <motion.article
                key={f.title}
                className="t-card"
                variants={{
                  hidden: { opacity: 1, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
              >
                <div className="t-card__top">
                  <span className="t-card__icon" aria-hidden="true">
                    <IconComp size={22} />
                  </span>
                  <span className="t-card__num" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </motion.article>
            );
          })}
        </motion.div>
        <Reveal>
          <ul className="checks checks--cols">
            {facilityChecklist.map((c) => (
              <li key={c}>
                <Check size={18} aria-hidden="true" /> {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
