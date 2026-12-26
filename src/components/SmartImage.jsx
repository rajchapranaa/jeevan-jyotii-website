import { useState } from "react";

export default function SmartImage({
  src,
  alt,
  className = "",
  priority = false,
  label = "Photo placeholder",
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div className={`smart-img-wrap ${className}`}>
      {!priority && !loaded && <div className="smart-img-shimmer" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={
          priority
            ? undefined
            : {
                opacity: loaded ? 1 : 0,
                transform: loaded ? "scale(1)" : "scale(1.04)",
              }
        }
      />
    </div>
  );
}
