import { motion } from "framer-motion";
import { Phone, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { whyChoose, careStandards, site, telHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

export default function WhyChoose() {
  const { lang } = useSite();
  const isHi = lang === "hi";

  return (
    <section className="section section--sage" id="why-us">
      <div className="container why-split">
        <div>
          <Reveal>
            <p className="eyebrow">{isHi ? "हमारी विशेषताएँ" : "Why Choose Us"}</p>
            <h2>
              {isHi ? (
                "मेरठ का विश्वसनीय नशा मुक्ति केंद्र"
              ) : (
                <>
                  Meerut&apos;s Trusted{" "}
                  <span className="text-accent">De-Addiction Centre</span>
                </>
              )}
            </h2>
            <p className="lead">
              {isHi
                ? "जीवन ज्योति फाउंडेशन मेरठ में शराब, ड्रग्स और तंबाकू की लत के लिए चिकित्सकीय देखरेख, परामर्श और पुनर्वास सेवा प्रदान करता है।"
                : `${site.name} provides structured drug, alcohol, and substance de-addiction care in Meerut with medical supervision, counselling, and family support.`}
            </p>
          </Reveal>

          <motion.ol
            className="why-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ staggerChildren: 0.06 }}
          >
            {whyChoose.map((w, i) => (
              <motion.li
                key={w.title}
                className="why-list__item"
                variants={{
                  hidden: { opacity: 1, x: -12 },
                  show: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <span className="why-list__badge" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        <div className="why-right">
          <Reveal className="metrics-card">
            <h3>{isHi ? "देखभाल और सहायता मानक" : "Care & Support Standards"}</h3>
            <ul className="checks" style={{ margin: 0 }}>
              {careStandards.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="helpline-card">
            <small>{isHi ? "सहायता हेल्पलाइन" : "SUPPORT HELPLINE"}</small>
            <a href={telHref} className="helpline-card__num">
              {site.phone.display}
            </a>
            <p>
              {isHi
                ? `${site.name} मेरठ में मानसिक स्वास्थ्य और नशा मुक्ति के लिए 24×7 सहायता प्रदान करता है।`
                : `${site.name} offers confidential guidance for substance addiction and behavioural recovery. Our helpline is available 24 hours, 7 days a week in Meerut.`}
            </p>
            <a href={telHref} className="btn-white">
              <Phone size={16} aria-hidden="true" />
              {isHi ? "अभी कॉल करें — निःशुल्क" : "Call Now — Free"}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
