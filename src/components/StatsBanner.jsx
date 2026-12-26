import { motion } from "framer-motion";
import Icon from "./Icon.jsx";
import { stats } from "../data/site.js";

export default function StatsBanner() {
  return (
    <section className="stats-banner" aria-label="Centre Care Pillars">
      <div className="container">
        <motion.div
          className="stats-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.06 }}
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className="stat-card"
              variants={{
                hidden: { opacity: 1, y: 12 },
                show: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <span className="stat-card__icon" aria-hidden="true">
                <Icon name={s.icon} size={22} />
              </span>
              <div className="stat-card__val">{s.value}</div>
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
