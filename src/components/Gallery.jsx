import { lazy, Suspense, useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import SmartImage from "./SmartImage.jsx";
import Reveal from "./Reveal.jsx";
import { images } from "../data/site.js";

const Lightbox = lazy(() => import("./Lightbox.jsx"));

export default function Gallery() {
  const [active, setActive] = useState(null);
  const items = images.gallery;

  return (
    <section className="section section--beige" id="gallery">
      <div className="container">
        <SectionHeading eyebrow="Gallery" title="A look inside the centre" />
        <div className="gallery">
          {items.map((g, i) => (
            <Reveal
              key={g.alt}
              delay={(i % 4) * 0.05}
              y={16}
              className="gallery__item"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Open image: ${g.alt}`}
              >
                <SmartImage src={g.src} alt={g.alt} label={g.alt} />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Suspense fallback={null}>
        {active !== null && (
          <Lightbox items={items} index={active} setIndex={setActive} />
        )}
      </Suspense>
    </section>
  );
}
