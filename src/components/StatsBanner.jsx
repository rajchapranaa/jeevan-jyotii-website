import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Icon from "./Icon.jsx";
import { stats } from "../data/site.js";

function CountUp({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function StatsBanner() {
  return (
    <section className="stats-banner" aria-label="Centre Impact Statistics">
      <div className="container">
        <motion.div
          className="stats-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.08 }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className="stat-card"
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.96 },
                show: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <span className="stat-card__icon" aria-hidden="true">
                <Icon name={s.icon} size={22} />
              </span>
              <div className="stat-card__val">
                <CountUp target={s.num} suffix={s.suffix} />
              </div>
              <div className="stat-card__label">{s.label}</div>
              <div className="stat-card__hi" lang="hi">
                {s.hi}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
