// Image configuration. All values are null until you add your own images.
// Put files in frontend/public/images/<folder>/ and reference them with a path
// starting at /images/, e.g. "/images/hero/hero.webp".
// When `src` is null, an on-brand placeholder is shown instead.

export const images = {
  // Background of the right half of the hero (recommended 1600×1200, WebP).
  hero: {
    src: null, // e.g. "/images/hero/hero.webp"
    alt: "", // describe the image; leave empty if purely decorative
    width: 1600,
    height: 1200,
  },
  // Founder portrait (recommended square, at least 800×800).
  founder: {
    src: null, // e.g. "/images/about/viktoriya.webp"
    alt: "Viktoriya, founder of VixDev Digital Studio",
    width: 800,
    height: 800,
  },
};

// Portfolio screenshots are configured per project in src/config/portfolio.js.
// Optional service images are configured per service in src/config/pricing.js.
