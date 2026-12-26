import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import { faqs, site } from "../data/site.js";

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section section--beige" id="faq">
      <div className="container container--narrow">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          text={`Can't find your answer? Call ${site.phone.display}. Our counsellors can help.`}
        />
        <Reveal className="faq">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq__item ${isOpen ? "is-open" : ""}`} key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    id={`faq-btn-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={20} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className="faq__panel"
                >
                  <div className="faq__panel-inner">
                    <p>{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
