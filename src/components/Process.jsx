import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading.jsx";
import { process } from "../data/site.js";

export default function Process() {
  return (
    <section className="section section--forest" id="approach">
      <div className="container">
        <SectionHeading
          light
          eyebrow="Our Approach"
          title="A gentle, step-by-step path to recovery"
        />
        <ol className="timeline">
          {process.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
            >
              <span className="timeline__num">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
