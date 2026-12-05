import Reveal from "./Reveal.jsx";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  center = true,
}) {
  return (
    <Reveal
      className={`heading ${center ? "center" : ""} ${light ? "light" : ""}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </Reveal>
  );
}
