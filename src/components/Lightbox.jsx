import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SmartImage from "./SmartImage.jsx";

export default function Lightbox({ items, index, setIndex }) {
  const close = () => setIndex(null);
  const prev = () => setIndex((index - 1 + items.length) % items.length);
  const next = () => setIndex((index + 1) % items.length);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  const item = items[index];
  return (
    <motion.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={close}
    >
      <button
        className="lightbox__btn lightbox__close"
        onClick={close}
        aria-label="Close"
      >
        <X />
      </button>
      <button
        className="lightbox__btn lightbox__prev"
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        aria-label="Previous"
      >
        <ChevronLeft />
      </button>
      <motion.figure
        key={index}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
      >
        <SmartImage src={item.src} alt={item.alt} label={item.alt} />
        <figcaption>{item.alt}</figcaption>
      </motion.figure>
      <button
        className="lightbox__btn lightbox__next"
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        aria-label="Next"
      >
        <ChevronRight />
      </button>
    </motion.div>
  );
}
