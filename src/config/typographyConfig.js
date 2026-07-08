export const typographyConfig = {
  fontFamilies: {
    base: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    display: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"SFMono-Regular", Consolas, "Liberation Mono", monospace',
  },
  sizes: {
    heroTitle: "clamp(3.15rem, 4.85vw, 5.15rem)",
    sectionTitle: "clamp(1.45rem, 2vw, 2rem)",
    cardTitle: "1.05rem",
    body: "1rem",
    smallNote: "0.875rem",
  },
  weights: {
    regular: 400,
    medium: 500,
    semibold: 650,
    bold: 760,
  },
  lineHeights: {
    tight: 1.02,
    heroTitle: 1.04,
    heading: 1.14,
    body: 1.65,
    compact: 1.35,
  },
  letterSpacing: {
    default: "0",
    nav: "0",
    badge: "0.055em",
  },
  textTransform: {
    nav: "none",
    badge: "uppercase",
    button: "none",
    sectionEyebrow: "uppercase",
  },
};
