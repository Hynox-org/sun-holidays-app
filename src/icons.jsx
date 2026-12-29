import React from "react";

// Centralized Google Material Symbols Rounded icon collection.
// Loaded via Google Fonts in `scripts/build-react.mjs`.
// Shared by both React components (`<Icon />`) and dynamic DOM helpers (`iconSvg()`).
export const MATERIAL_ICONS = {
  phone: "call",
  mail: "mail",
  chevronDown: "keyboard_arrow_down",
  chevronLeft: "chevron_left",
  chevronRight: "chevron_right",
  menu: "menu",
  close: "close",
  pause: "pause",
  play: "play_arrow",
  search: "search",
  star: "star",
  externalLink: "open_in_new",
  send: "send",
};

function isFilled(fill) {
  return Boolean(fill && fill !== "none");
}

export function iconSvg(
  name,
  { size = 18, fill = "none", className = "" } = {},
) {
  const glyph = MATERIAL_ICONS[name];
  if (!glyph) return "";
  const filled = isFilled(fill) ? 1 : 0;
  const cls = [
    "material-symbols-rounded",
    "ui-icon",
    `ui-icon-${name}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return `<span class="${cls}" style="font-size:${size}px;font-variation-settings:'FILL' ${filled},'wght' 450,'GRAD' 0,'opsz' ${Math.max(20, Math.min(48, Math.round(size)))}" aria-hidden="true">${glyph}</span>`;
}

export function starsHtml(rating = 5, size = 18) {
  const filledCount = Math.max(0, Math.min(5, Math.floor(Number(rating) || 0)));
  let out = "";
  for (let i = 0; i < 5; i++) {
    out += iconSvg("star", {
      size,
      fill: i < filledCount ? "currentColor" : "none",
      className: i < filledCount ? "star-filled" : "star-empty",
    });
  }
  return out;
}

export function Icon({
  name,
  size = 18,
  fill = "none",
  className = "",
}) {
  const glyph = MATERIAL_ICONS[name];
  if (!glyph) return null;
  const filled = isFilled(fill) ? 1 : 0;
  const opsz = Math.max(20, Math.min(48, Math.round(size)));
  const cls = [
    "material-symbols-rounded",
    "ui-icon",
    `ui-icon-${name}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span
      className={cls}
      style={{
        fontSize: `${size}px`,
        fontVariationSettings: `'FILL' ${filled}, 'wght' 450, 'GRAD' 0, 'opsz' ${opsz}`,
      }}
      aria-hidden="true"
    >
      {glyph}
    </span>
  );
}
