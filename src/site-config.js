// Centralized branding and contact configuration.
// Update these values in one place to customize the site for your business.
export const SITE_CONFIG = {
  name: "Sun Holidays",
  legalName: "Sun Holidays Tours & Travels",
  tagline: "Travel across India · Tailored for you",
  primaryPhone: "+91 88705 24355",
  primaryPhoneHref: "tel:+918870524355",
  phones: [
    { label: "+91 88705 24355", href: "tel:+918870524355" },
    { label: "+91 86376 87531", href: "tel:+918637687531" },
  ],
  whatsappNumber: "918870524355",
  email: "sunholidays2014@gmail.com",
  emailHref: "mailto:sunholidays2014@gmail.com",
  address: "V. Pudur, Thoothukudi · 628905",
  locationSummary: "V. Pudur, Thoothukudi",
  credit: {
    name: "HYNOX",
    url: "https://www.hynox.in/",
  },
  storageBucket: "trip-videos",
};

export function whatsappUrl(message = "") {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
