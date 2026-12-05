import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { whyChoose, performanceMetrics, site, telHref } from "../data/site.js";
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
                "मेरठ का सबसे विश्वसनीय नशा मुक्ति केंद्र"
              ) : (
                <>
                  Meerut&apos;s Most Trusted{" "}
                  <span className="text-accent">De-Addiction Centre</span>
                </>
              )}
            </h2>
            <p className="lead">
              {isHi
                ? "जीवन ज्योति फाउंडेशन मेरठ के सबसे प्रतिष्ठित नशा मुक्ति केंद्रों में से एक है — 99% सफलता दर के साथ शराब, ड्रग्स और तंबाकू की लत का उपचार।"
                : `${site.name} is one of Meerut's most established drug & alcohol rehabilitation centres — treating alcohol, drugs, tobacco and more, backed by a 99% success rate.`}
            </p>
          </Reveal>

          <motion.ol
            className="why-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ staggerChildren: 0.08 }}
          >
            {whyChoose.map((w, i) => (
              <motion.li
                key={w.title}
                className="why-list__item"
                variants={{
                  hidden: { opacity: 0, x: -18 },
                  show: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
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
            <h3>{isHi ? "प्रदर्शन मेट्रिक्स" : "Performance Metrics"}</h3>
            <div className="metrics-list">
              {performanceMetrics.map((m, i) => (
                <div key={m.label} className="metric-row">
                  <div className="metric-row__head">
                    <span>{m.label}</span>
                    <strong>{m.value}%</strong>
                  </div>
                  <div className="metric-bar" role="progressbar" aria-valuenow={m.value} aria-valuemin={0} aria-valuemax={100}>
                    <motion.div
                      className="metric-bar__fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.value}%` }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="helpline-card">
            <small>{isHi ? "सहायता हेल्पलाइन" : "SUPPORT HELPLINE"}</small>
            <a href={telHref} className="helpline-card__num">
              {site.phone.display}
            </a>
            <p>
              {isHi
                ? `${site.name} मेरठ में मानसिक स्वास्थ्य और नशा मुक्ति के लिए 24×7 विशेषज्ञ सहायता प्रदान करता है।`
                : `${site.name} Rehab Centre treats common mental health problems and behavioural disorders. Our experts are available 24 hours, 7 days a week in Meerut.`}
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
