import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck, Phone, ArrowRight } from "lucide-react";
import SmartImage from "./SmartImage.jsx";
import { hero, images, telHref } from "../data/site.js";
import { useSite } from "../context/SiteContext.jsx";

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const { lang } = useSite();
  const isHi = lang === "hi";
  const trustList = isHi ? hero.trustHi : hero.trust;

  return (
    <section className="hero" id="home">
      <SmartImage
        src={images.hero}
        alt="Medical and rehabilitation support at Jeevan Jyoti Foundation"
        className="hero__bg"
        priority
        label=""
      />
      <div className="hero__overlay" />
      <div className="container hero__inner">
        <div className="hero__grid">
          <motion.div
            key={lang}
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.1, delayChildren: 0.05 }}
            className="hero__content"
          >
            <motion.p variants={item} className="eyebrow eyebrow--gold">
              {isHi ? hero.eyebrowHi : hero.eyebrow}
            </motion.p>
            <motion.h1 variants={item}>
              {isHi ? hero.titleHi : hero.title}
            </motion.h1>
            <motion.p variants={item} className="hero__text">
              {isHi ? hero.textHi : hero.text}
            </motion.p>
            <motion.div variants={item} className="hero__cta">
              <a href={telHref} className="btn btn--gold">
                <Phone size={18} aria-hidden="true" />
                {isHi ? "निःशुल्क परामर्श लें" : "Talk to Our Counsellor"}
              </a>
              <Link to="/#programs" className="btn btn--ghost">
                {isHi ? "उपचार कार्यक्रम देखें" : "Explore Our Programs"}
              </Link>
            </motion.div>
            <motion.ul variants={item} className="hero__trust">
              {trustList.map((t) => (
                <li key={t}>
                  <ShieldCheck size={16} aria-hidden="true" /> {t}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.aside
            className="hero__card"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="hero__card-grid">
              <div className="hero__card-stat">
                <strong>5,200+</strong>
                <span>{isHi ? "काउंसलिंग" : "Counselled"}</span>
              </div>
              <div className="hero__card-stat">
                <strong>5,300+</strong>
                <span>{isHi ? "सफल रिकवरी" : "Recovered"}</span>
              </div>
              <div className="hero__card-stat">
                <strong>20 Yrs</strong>
                <span>{isHi ? "अनुभव" : "Experience"}</span>
              </div>
              <div className="hero__card-stat">
                <strong>99%</strong>
                <span>{isHi ? "सफलता दर" : "Success Rate"}</span>
              </div>
            </div>
            <a href={telHref} className="btn btn--gold btn--block">
              <Phone size={17} aria-hidden="true" />
              {isHi ? "अभी कॉल करें — निःशुल्क" : "Call Now — Free"}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
