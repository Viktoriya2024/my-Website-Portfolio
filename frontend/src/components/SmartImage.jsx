import { useState } from "react";
import { ImageIcon, UserRound } from "lucide-react";
import "./SmartImage.css";

/**
 * Reusable image slot.
 * - With `image.src`: renders a lazy-loaded <img> with fixed aspect ratio (no layout shift).
 * - Without `src`, or if the file fails to load: renders an on-brand placeholder
 *   with the same aspect ratio, so replacing it later changes nothing in the layout.
 *
 * Props:
 *   image     { src, alt, width, height } (from src/config/*)
 *   ratio     CSS aspect-ratio, e.g. "16 / 10" or "1 / 1"
 *   variant   "default" | "portrait" | "hero" – placeholder style
 *   label     optional caption on the placeholder (e.g. "Portrait coming soon")
 *   priority  true for above-the-fold images (eager loading)
 */
export default function SmartImage({
  image,
  ratio = "16 / 10",
  variant = "default",
  label,
  priority = false,
  className = "",
  sizes,
}) {
  const [failed, setFailed] = useState(false);
  const hasImage = Boolean(image?.src) && !failed;

  return (
    <div className={`smart-image smart-image--${variant} ${className}`} style={{ aspectRatio: ratio }}>
      {hasImage ? (
        <img
          src={image.src}
          alt={image.alt || ""}
          width={image.width}
          height={image.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="smart-image__placeholder" aria-hidden={label ? undefined : "true"}>
          {variant !== "hero" && (
            <span className="smart-image__icon">
              {variant === "portrait" ? (
                <UserRound size={28} strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <ImageIcon size={26} strokeWidth={1.5} aria-hidden="true" />
              )}
            </span>
          )}
          {label && <span className="smart-image__label">{label}</span>}
        </div>
      )}
    </div>
  );
}
