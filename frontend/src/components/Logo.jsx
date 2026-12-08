import { site } from "../config/site.js";

// Text-based logo with a lime diagonal slash. Pure SVG + text: sharp at any size.
export default function Logo({ className = "" }) {
  return (
    <span className={`logo ${className}`}>
      <svg className="logo__slash" viewBox="0 0 20 44" aria-hidden="true" focusable="false">
        <path d="M14 2 L4 42" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">{site.brand}</span>
        <span className="logo__sub">{site.brandSubtitle}</span>
      </span>
    </span>
  );
}
