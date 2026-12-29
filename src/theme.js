// Centralized, reusable theme & font configuration.
// To switch themes across the entire website, change ACTIVE_THEME below
// to any key in THEME_PRESETS ("coastal" | "azure" | "horizon" | "glacier").

export const ACTIVE_THEME = "horizon";

export const THEME_PRESETS = {
  coastal: {
    name: "Coastal Sky",
    metaColor: "#0C2D48",
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
    colors: {
      page: "#F1F5F9",
      band: "#E6EFF5",
      surface: "#FFFFFF",
      surfaceBright: "#FFFFFF",
      ink: "#0C2D48",
      muted: "#475E72",
      border: "#CBD5E1",
      borderSoft: "#DCE5EE",
      primary: "#0284C7",
      primaryHover: "#0369A1",
      primaryText: "#FFFFFF",
      accent: "#0369A1",
      accentBright: "#38BDF8",
      soft: "#E0F2FE",
      softStrong: "#BAE6FD",
      barBg: "#0C2D48",
      barText: "#E0F2FE",
      darkBg: "#0C2D48",
      darkText: "#F1F7FC",
      darkAccent: "#7DD3FC",
      glowA: "#BAE6FD99",
      glowB: "#E0F2FEAA",
      gridLine: "#0EA5E91E",
      shadowTint: "#0C2D481A",
      photoHeading: "#93DCFD",
      photoKicker: "#CFEFFF",
    },
    fonts: {
      heading: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
      body: '"Inter", system-ui, -apple-system, sans-serif',
    },
  },

  azure: {
    name: "Azure Editorial",
    metaColor: "#102A43",
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap",
    colors: {
      page: "#F4F5F7",
      band: "#E8EFF4",
      surface: "#FAFBFD",
      surfaceBright: "#FFFFFF",
      ink: "#102A43",
      muted: "#486581",
      border: "#D1DAE3",
      borderSoft: "#E1E8EE",
      primary: "#0284C7",
      primaryHover: "#0369A1",
      primaryText: "#FFFFFF",
      accent: "#0369A1",
      accentBright: "#38BDF8",
      soft: "#E6F4FE",
      softStrong: "#CDE8FC",
      barBg: "#102A43",
      barText: "#E6F4FE",
      darkBg: "#102A43",
      darkText: "#F2F7FB",
      darkAccent: "#8ED1FC",
      glowA: "#BAE6FD85",
      glowB: "#D9EEFC90",
      gridLine: "#0284C71A",
      shadowTint: "#102A4318",
      photoHeading: "#9FD8FB",
      photoKicker: "#D9F0FE",
    },
    fonts: {
      heading: '"Playfair Display", Georgia, serif',
      body: '"DM Sans", system-ui, -apple-system, sans-serif',
    },
  },

  horizon: {
    name: "Horizon Breeze",
    metaColor: "#153147",
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap",
    colors: {
      page: "#ECEFF1",
      band: "#E3ECEF",
      surface: "#F8FAFB",
      surfaceBright: "#FFFFFF",
      ink: "#153147",
      muted: "#4B6478",
      border: "#C5D5DE",
      borderSoft: "#D6E1E8",
      primary: "#1E81A6",
      primaryHover: "#176786",
      primaryText: "#FFFFFF",
      accent: "#166E8F",
      accentBright: "#2596BE",
      soft: "#DCF0F7",
      softStrong: "#C3E4F0",
      barBg: "#153147",
      barText: "#DCF0F7",
      darkBg: "#153147",
      darkText: "#F1F7FA",
      darkAccent: "#8ED3EA",
      glowA: "#B8E3F296",
      glowB: "#D6EEF799",
      gridLine: "#2596BE20",
      shadowTint: "#1531471A",
      photoHeading: "#92D7EE",
      photoKicker: "#D2EFF8",
    },
    fonts: {
      heading: '"Outfit", system-ui, -apple-system, sans-serif',
      body: '"Nunito Sans", system-ui, -apple-system, sans-serif',
    },
  },

  glacier: {
    name: "Glacier Minimal",
    metaColor: "#0F172A",
    fontsUrl:
      "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Sora:wght@500;600;700&display=swap",
    colors: {
      page: "#EEF2F6",
      band: "#E4ECF2",
      surface: "#FFFFFF",
      surfaceBright: "#FFFFFF",
      ink: "#0F172A",
      muted: "#475569",
      border: "#CBD5E1",
      borderSoft: "#DCE4EC",
      primary: "#0369A1",
      primaryHover: "#075985",
      primaryText: "#FFFFFF",
      accent: "#0284C7",
      accentBright: "#38BDF8",
      soft: "#E0F2FE",
      softStrong: "#BAE6FD",
      barBg: "#0F172A",
      barText: "#BAE6FD",
      darkBg: "#0F172A",
      darkText: "#F1F5F9",
      darkAccent: "#7DD3FC",
      glowA: "#BAE6FD8A",
      glowB: "#E0F2FE80",
      gridLine: "#0284C718",
      shadowTint: "#0F172A18",
      photoHeading: "#93DCFD",
      photoKicker: "#D4F0FE",
    },
    fonts: {
      heading: '"Sora", system-ui, -apple-system, sans-serif',
      body: '"Manrope", system-ui, -apple-system, sans-serif',
    },
  },
};

export const theme = THEME_PRESETS[ACTIVE_THEME];

// Generates the centralized theme override stylesheet (colors & typography only).
// Does not alter any HTML structure, layout geometry, or site content.
export function generateThemeCss(t = theme) {
  const c = t.colors;
  const f = t.fonts;
  return `/* Auto-generated from src/theme.js (${t.name}) — edit src/theme.js to change theme or fonts. */
:root,
body.site-v2,
body.site-editorial,
body.site-reference,
body.creative-preview {
  --ink: ${c.ink};
  --forest: ${c.ink};
  --paper: ${c.page};
  --warm: ${c.primary};
  --muted: ${c.muted};
  --line: ${c.border};
  --accent: ${c.accent};
  --cream: ${c.band};
  --gold: ${c.primary};
  --white: ${c.surfaceBright};

  --theme-page: ${c.page};
  --theme-band: ${c.band};
  --theme-surface: ${c.surface};
  --theme-surface-bright: ${c.surfaceBright};
  --theme-ink: ${c.ink};
  --theme-muted: ${c.muted};
  --theme-border: ${c.border};
  --theme-border-soft: ${c.borderSoft};
  --theme-primary: ${c.primary};
  --theme-primary-hover: ${c.primaryHover};
  --theme-primary-text: ${c.primaryText};
  --theme-accent: ${c.accent};
  --theme-accent-bright: ${c.accentBright};
  --theme-soft: ${c.soft};
  --theme-soft-strong: ${c.softStrong};
  --theme-bar-bg: ${c.barBg};
  --theme-bar-text: ${c.barText};
  --theme-dark-bg: ${c.darkBg};
  --theme-dark-text: ${c.darkText};
  --theme-dark-accent: ${c.darkAccent};
  --theme-font-heading: ${f.heading};
  --theme-font-body: ${f.body};

  background: var(--theme-page);
  color: var(--theme-ink);
  font-family: var(--theme-font-body);
}

/* Typography — centralized heading & body font pairing */
body.site-reference,
body.site-reference .button,
body.site-reference input,
body.site-reference select,
body.site-reference textarea,
body.site-reference .carousel-photo span,
body.site-reference .catalogue-grid .tour-body h3,
body.site-reference .catalogue-grid .tour-bottom strong {
  font-family: var(--theme-font-body);
}

body.site-reference .hero-v3 h1,
body.site-reference .section-head h2,
body.site-reference .about-copy h2,
body.site-reference .journey-copy h2,
body.site-reference .enquiry h2,
body.site-reference .page-title h1,
body.site-reference .category-tile h3,
body.site-reference .destination-tile h2,
body.site-reference .detail-content h1,
body.site-reference .detail-itinerary h2,
body.site-reference .blog-grid h2,
body.site-editorial .review h3,
body.site-editorial .video-card h3,
body.site-editorial .journey-copy .journey-step,
body.creative-preview .atlas-heading h3,
body.creative-preview .atlas-caption h3,
body.creative-preview .atlas-stamp strong,
.offer-copy h2,
.offer-discount {
  font-family: var(--theme-font-heading);
}

/* Announcement bar & header navigation */
.site-reference .announcement,
.creative-preview .announcement {
  background: var(--theme-bar-bg);
  color: var(--theme-bar-text);
}
.site-reference .announcement a {
  color: var(--theme-bar-text);
}

.site-reference header.sun-nav {
  background: color-mix(in srgb, var(--theme-surface-bright) 96%, transparent);
  border-color: var(--theme-border);
  box-shadow: 0 10px 36px ${c.shadowTint};
}
.site-reference .sun-nav nav a[aria-current="page"],
.site-reference[data-page="packages"] .nav-drop > button,
.site-reference[data-page="detail"] .nav-drop > button {
  color: var(--theme-accent);
}
.site-reference .nav-dropdown {
  background: var(--theme-surface-bright);
  border-color: var(--theme-border);
  box-shadow: 0 16px 42px ${c.shadowTint};
}
.site-reference .nav-dropdown a:hover {
  background: var(--theme-soft);
}
.site-reference header.sun-nav .menu-toggle {
  background: var(--theme-soft);
  color: var(--theme-ink);
}
.site-reference .mobile-nav:not([hidden]) {
  background: var(--theme-surface-bright);
  border-color: var(--theme-border);
}
.site-reference .mobile-nav a {
  border-bottom-color: var(--theme-border-soft);
}

/* Buttons */
.site-reference .primary,
.site-reference .warm,
.creative-preview .primary,
.creative-preview .warm,
.creative-preview .mobile-enquiry,
.creative-preview .tile-link,
.creative-preview .catalogue-grid .tour-bottom .enquire,
.creative-preview .education .edu-grid .tour-bottom .enquire,
.creative-preview .enquiry .primary,
.site-reference .catalogue-grid .tour-bottom .enquire,
.site-reference .education .edu-grid .tour-bottom .enquire,
.site-reference .enquiry .primary,
.site-reference .mobile-enquiry,
.site-reference .tile-link {
  background: var(--theme-primary);
  border-color: var(--theme-primary);
  color: var(--theme-primary-text);
  box-shadow: 0 7px 18px ${c.shadowTint};
}
.site-reference .primary:hover,
.site-reference .warm:hover,
.creative-preview .primary:hover,
.creative-preview .warm:hover,
.creative-preview .catalogue-grid .tour-bottom .enquire:hover,
.creative-preview .education .edu-grid .tour-bottom .enquire:hover {
  background: var(--theme-primary-hover);
  border-color: var(--theme-primary-hover);
  color: var(--theme-primary-text);
}
.site-reference .outline {
  color: var(--theme-ink);
  background: var(--theme-surface);
  border-color: var(--theme-border);
}
.site-reference .outline:hover {
  background: var(--theme-soft);
  border-color: var(--theme-accent);
  color: var(--theme-ink);
}

/* Hero & subtle sky-blue grid background */
.site-reference .hero-v3,
.creative-preview .hero-v3,
.site-reference .catalogue,
.creative-preview .catalogue,
.site-reference .package-detail,
.creative-preview .package-detail,
.site-reference .blog-section,
.creative-preview .blog-section {
  background:
    radial-gradient(ellipse at 5% 45%, ${c.glowA} 0%, transparent 42%),
    radial-gradient(ellipse at 98% 8%, ${c.glowB} 0%, transparent 35%),
    linear-gradient(var(--theme-surface), var(--theme-page));
}
.site-reference .hero-v3::before,
.site-reference .catalogue::before,
.creative-preview .hero-v3::before,
.creative-preview .catalogue::before {
  background-image:
    linear-gradient(to right, ${c.gridLine} 1px, transparent 1px),
    linear-gradient(to bottom, ${c.gridLine} 1px, transparent 1px);
}
.site-reference .hero-v3 h1,
.site-reference .section-head h2,
.site-reference .about-copy h2,
.site-reference .journey-copy h2,
.site-reference .page-title h1 {
  color: var(--theme-ink);
}
.site-reference .hero-v3 h1 em,
.creative-preview .hero-v3 h1 em {
  color: var(--theme-accent);
}
.site-reference .hero-v3 p,
.site-reference .page-title p {
  color: var(--theme-muted);
}
.site-reference .eyebrow,
.site-reference .editorial-kicker,
.creative-preview .offer-kicker,
.creative-preview .eyebrow,
.creative-preview .editorial-kicker {
  color: var(--theme-accent);
}
.site-reference .carousel-control button {
  background: var(--theme-surface-bright);
  border-color: var(--theme-border);
  color: var(--theme-accent);
}
.site-reference .carousel-control button:hover {
  background: var(--theme-soft);
}

/* Quick search strip & journey strip */
.site-reference .quick-search {
  background: var(--theme-surface-bright);
  border-color: var(--theme-border);
  box-shadow: 0 10px 35px ${c.shadowTint};
}
.site-reference .quick-search select {
  border-color: var(--theme-border);
  background: var(--theme-surface);
  color: var(--theme-ink);
}
.creative-preview .journey-strip {
  border-block-color: var(--theme-border);
}
.creative-preview .strip-label {
  color: var(--theme-accent);
}
.creative-preview .journey-strip a {
  color: var(--theme-ink);
}
.creative-preview .journey-strip a:hover {
  color: var(--theme-accent);
}
.creative-preview .journey-strip i {
  background: var(--theme-accent-bright);
}

/* Category & destination photo tiles */
.site-reference .category-tile h3,
.site-reference .destination-tile h2 {
  color: ${c.photoHeading};
}
.site-reference .category-tile > div > span:first-child {
  color: ${c.photoKicker};
}

/* Dark white alternating bands */
.site-reference .education,
.creative-preview .education,
.site-reference .journey-section,
.creative-preview .journey-section,
.site-reference .review-wrap,
.creative-preview .review-wrap,
.site-reference footer,
.creative-preview footer {
  background: var(--theme-band);
  color: var(--theme-ink);
}

/* Cards, filters, breadcrumbs, detail view & blogs */
.site-reference .catalogue-tools label {
  background: var(--theme-surface-bright);
  border-color: var(--theme-border);
  color: var(--theme-ink);
}
.site-reference .breadcrumbs {
  color: var(--theme-muted);
}
.site-reference .breadcrumbs a {
  background: var(--theme-soft);
  color: var(--theme-ink);
}
.site-reference .catalogue-grid .tour,
.site-reference .package-grid .tour,
.site-reference .education .edu-grid .tour,
.site-reference .catalogue-grid .empty,
.site-reference .detail-content,
.site-reference .detail-itinerary,
.site-reference .blog-grid article,
.site-reference .review {
  background: var(--theme-surface);
  border-color: var(--theme-border);
  box-shadow: 0 12px 32px ${c.shadowTint};
}
.site-reference .catalogue-grid .tour-bottom strong,
.site-reference .detail-price,
.site-reference .trip-detail-link,
.site-reference .education .edu-grid .tour-details,
.site-reference .education .edu-grid .tour-details summary,
.site-reference .education .card-credit a,
.site-editorial .card-credit a,
.site-editorial .footer-hynox {
  color: var(--theme-accent);
}
.site-editorial .pill {
  color: var(--theme-accent);
}
.site-editorial .pill + .pill {
  color: var(--theme-muted);
  border-left-color: var(--theme-border);
}
.site-reference .detail-facts {
  border-color: var(--theme-border-soft);
}
.site-reference .detail-facts span,
.site-reference .detail-content small,
.site-editorial .card-credit {
  color: var(--theme-muted);
}
.site-reference .detail-itinerary li {
  border-bottom-color: var(--theme-border-soft);
}
.site-editorial .about-facts,
.site-editorial .about-facts > div,
.site-editorial .google-review-badge {
  border-color: var(--theme-border);
}
.site-editorial .journey-copy .journey-step {
  background: var(--theme-surface-bright);
  color: var(--theme-accent);
  border-color: var(--theme-border);
  box-shadow: 0 0 0 5px var(--theme-band);
}
.site-editorial .stars {
  color: var(--theme-primary);
}
.site-editorial .demo-label {
  color: var(--theme-accent);
}

/* Travel atlas */
.creative-preview .travel-atlas {
  background: var(--theme-surface);
  border-color: var(--theme-border);
  box-shadow: 0 15px 55px ${c.shadowTint};
}
.creative-preview .atlas-kicker,
.creative-preview .atlas-chevron {
  color: var(--theme-accent);
}
.creative-preview .atlas-dot {
  background: var(--theme-accent-bright);
  box-shadow: 0 0 0 5px var(--theme-soft);
}
.creative-preview .atlas-heading h3 {
  color: var(--theme-ink);
}
.creative-preview .atlas-heading p,
.creative-preview .atlas-pick small {
  color: var(--theme-muted);
}
.creative-preview .atlas-pick {
  color: var(--theme-ink);
}
.creative-preview .atlas-pick[aria-pressed="true"] {
  border-color: var(--theme-primary);
  background: var(--theme-surface-bright);
  box-shadow: 0 7px 20px ${c.shadowTint};
}
.creative-preview .atlas-caption > span,
.creative-preview .atlas-actions > span {
  color: ${c.photoKicker};
}
.creative-preview .atlas-stamp {
  border-color: ${c.softStrong};
  color: ${c.soft};
}
.creative-preview .atlas-navigation button {
  border-color: ${c.softStrong};
  background: color-mix(in srgb, ${c.darkBg} 65%, transparent);
}

/* Offer dialog */
.offer-dialog,
.site-editorial .offer-dialog {
  background: var(--theme-surface);
  color: var(--theme-ink);
  border: 1px solid var(--theme-border);
  overscroll-behavior: contain;
}
.creative-preview .offer-discount {
  color: var(--theme-accent);
}
.offer-close {
  background: var(--theme-surface-bright);
  color: var(--theme-ink);
  border: 1px solid var(--theme-border);
  display: grid;
  place-items: center;
  cursor: pointer;
}
.offer-close:hover {
  background: var(--theme-soft);
}
.offer-fab {
  position: fixed;
  right: max(22px, env(safe-area-inset-right, 0px));
  bottom: max(22px, env(safe-area-inset-bottom, 0px));
  z-index: 18;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 50px;
  padding: 0 20px;
  border: 1px solid var(--theme-primary);
  border-radius: 999px;
  background: var(--theme-primary);
  color: var(--theme-primary-text);
  font-family: var(--theme-font-body);
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 10px 26px ${c.shadowTint}, 0 4px 10px rgba(0, 0, 0, 0.12);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}
.offer-fab:hover {
  background: var(--theme-primary-hover);
  border-color: var(--theme-primary-hover);
  transform: translateY(-2px);
  box-shadow: 0 14px 30px ${c.shadowTint}, 0 6px 14px rgba(0, 0, 0, 0.16);
}
.offer-fab:focus-visible {
  outline: 3px solid var(--theme-soft-strong);
  outline-offset: 3px;
}
.offer-fab:active {
  transform: scale(0.96);
}
@media (max-width: 580px) {
  .offer-fab,
  .offer-dialog,
  .offer-dialog[open],
  .site-reference .offer-dialog[open] {
    display: none !important;
  }
}

/* Reels — Clean, borderless, scrollbar-free video-focused embed strip */
.site-editorial .video-grid,
.site-v2 .video-grid {
  display: flex;
  flex-wrap: nowrap;
  max-width: 100%;
  gap: 20px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  padding: 4px 2px 6px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.site-editorial .video-grid::-webkit-scrollbar,
.site-v2 .video-grid::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
.site-editorial .video-card,
.site-v2 .video-card {
  flex: 0 0 clamp(290px, 26vw, 325px);
  min-width: 0;
  scroll-snap-align: start;
}
.site-editorial .video-card.reel-frame,
.site-v2 .video-card.reel-frame {
  padding: 4px;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
}
/* Crop Instagram chrome (top "View profile" header & bottom likes/comment footer)
   so primarily the video area shows cleanly. */
.site-editorial .video-card.reel-frame > div.reel-embed {
  padding: 0;
  position: relative;
  width: 100%;
  height: 396px;
  border: 0;
  border-radius: 14px;
  overflow: hidden;
  background: transparent;
}
.reel-embed iframe {
  position: absolute;
  top: -54px;
  left: -1px;
  width: calc(100% + 2px);
  height: 620px;
  border: 0;
  display: block;
  background: transparent;
}
.site-editorial .video-card.reel-frame > div.reel-meta {
  padding: 10px 4px 2px;
}
.site-editorial .video-card.reel-frame h3 {
  margin: 0 0 2px;
  font-size: 18px;
  color: var(--theme-ink);
}
.site-editorial .video-card.reel-frame p {
  margin: 0;
  font-size: 14px;
  color: var(--theme-muted);
}
@media (max-width: 580px) {
  .site-editorial .video-card,
  .site-v2 .video-card {
    flex: 0 0 84%;
  }
  .site-editorial .video-card.reel-frame > div.reel-embed {
    height: 380px;
  }
  .reel-embed iframe {
    top: -52px;
    height: 600px;
  }
}

/* Enquiry dark section */
.site-reference .enquiry,
.site-editorial .enquiry {
  background: var(--theme-dark-bg);
  color: var(--theme-dark-text);
}
.site-reference .enquiry h2,
.site-editorial .enquiry h2 {
  color: var(--theme-dark-text);
}
.site-editorial .enquiry .eyebrow {
  color: var(--theme-dark-accent);
}
.site-editorial .enquiry p,
.site-editorial .enquiry-credit {
  color: var(--theme-bar-text);
}
.site-editorial .enquiry form {
  border-color: color-mix(in srgb, var(--theme-dark-accent) 35%, transparent);
}
.site-editorial .enquiry-credit a {
  color: var(--theme-dark-accent);
}

/* Vector icon alignment (Google Material Symbols Rounded from src/icons.jsx) */
.material-symbols-rounded.ui-icon {
  font-family: "Material Symbols Rounded";
  font-weight: normal;
  font-style: normal;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
  flex-shrink: 0;
  vertical-align: middle;
  user-select: none;
  -webkit-font-smoothing: antialiased;
}
.site-reference .announcement a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.site-reference .nav-drop > button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.site-reference header.sun-nav .menu-toggle {
  align-items: center;
  justify-content: center;
}
.site-reference .carousel-control button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}
.site-editorial .stars {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.site-reference .breadcrumbs .crumb-sep {
  display: inline-flex;
  align-items: center;
  color: var(--theme-muted);
}
.creative-preview .atlas-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.reel-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.reel-play {
  padding-left: 0;
}
.reel-play .ui-icon-play {
  margin-left: 2px;
}

/* Full-bleed GT Holidays-inspired landing hero banner (images + looping videos) */
.hero-banner {
  position: relative;
  width: 100%;
  height: clamp(460px, 74vh, 660px);
  margin-top: 14px;
  overflow: hidden;
  background: var(--theme-dark-bg);
  isolation: isolate;
}
.hero-banner-track,
.hero-banner-slide {
  position: absolute;
  inset: 0;
}
.hero-banner-slide {
  opacity: 0;
  transition: opacity 0.85s ease;
  pointer-events: none;
}
.hero-banner-slide.active {
  opacity: 1;
}
.hero-banner-slide img,
.hero-banner-slide video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.hero-banner-scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(12, 30, 44, 0.34) 0%,
    rgba(12, 30, 44, 0.44) 55%,
    rgba(12, 30, 44, 0.62) 100%
  );
  pointer-events: none;
}
.hero-banner-content {
  position: relative;
  z-index: 2;
  height: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: #ffffff;
}
.hero-banner-content.banner-text-in {
  animation: bannerTextIn 0.55s ease both;
}
@keyframes bannerTextIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.hero-banner-accent {
  font-family: "Playfair Display", Georgia, serif;
  font-style: italic;
  font-weight: 500;
  font-size: clamp(28px, 4.2vw, 54px);
  line-height: 1.05;
  color: var(--theme-dark-accent);
  text-shadow: 0 2px 14px rgba(0, 0, 0, 0.4);
  margin-bottom: 4px;
}
.hero-banner-title {
  margin: 0 0 14px;
  font-family: var(--theme-font-heading);
  font-size: clamp(36px, 5.8vw, 76px);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.025em;
  color: #ffffff;
  text-shadow: 0 3px 18px rgba(0, 0, 0, 0.38);
}
.hero-banner-subtitle {
  margin: 0;
  max-width: 600px;
  font-family: var(--theme-font-body);
  font-size: clamp(14px, 1.4vw, 18px);
  font-weight: 500;
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.94);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.42);
}
.hero-banner-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 48px;
  height: 60px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  display: grid;
  place-items: center;
  background: rgba(15, 32, 46, 0.38);
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s ease;
}
.hero-banner-arrow:hover {
  background: rgba(15, 32, 46, 0.68);
}
.hero-banner-arrow.prev {
  left: max(18px, 3vw);
}
.hero-banner-arrow.next {
  right: max(18px, 3vw);
}
.hero-banner-dots {
  position: absolute;
  left: 50%;
  bottom: 22px;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 8px;
}
.hero-banner-dots button {
  width: 10px;
  height: 10px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.48);
  cursor: pointer;
  transition: width 0.25s ease, background 0.25s ease;
}
.hero-banner-dots button.active {
  width: 28px;
  background: var(--theme-dark-accent);
}
@media (max-width: 680px) {
  .hero-banner {
    height: clamp(360px, 60vh, 460px);
    margin-top: 10px;
  }
  .hero-banner-content {
    padding: 0 54px;
  }
  .hero-banner-arrow {
    width: 36px;
    height: 46px;
  }
  .hero-banner-arrow.prev {
    left: 10px;
  }
  .hero-banner-arrow.next {
    right: 10px;
  }
  .hero-banner-dots {
    bottom: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hero-banner-slide,
  .hero-banner-content.banner-text-in {
    transition: none;
    animation: none;
  }
}

/* Bottom-left direct WhatsApp floating button (desktop/tablet only) */
.wa-fab {
  position: fixed;
  left: max(22px, env(safe-area-inset-left, 0px));
  bottom: max(22px, env(safe-area-inset-bottom, 0px));
  z-index: 18;
  width: 54px;
  height: 54px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #25d366;
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 10px 26px rgba(37, 211, 102, 0.32), 0 4px 10px rgba(0, 0, 0, 0.16);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
}
.wa-fab:hover {
  background: #1eb958;
  transform: translateY(-2px);
  box-shadow: 0 14px 30px rgba(37, 211, 102, 0.4), 0 6px 14px rgba(0, 0, 0, 0.2);
}
.wa-fab:focus-visible {
  outline: 3px solid #bbf7d0;
  outline-offset: 3px;
}
.wa-fab:active {
  transform: scale(0.95);
}
@media (max-width: 580px) {
  .wa-fab {
    display: none !important;
  }
}
`;
}
