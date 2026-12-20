// ============================================================
// NOIRÉ — CENTRAL RESTAURANT CONFIGURATION
// Everything a new owner needs to change lives in this file:
// name, tagline, contact details, hours, socials, WhatsApp.
// ============================================================

export const restaurant = {
  name: "NOIRÉ",
  tagline: "An Experience Beyond Taste.",
  statement: "Thoughtfully crafted cuisine. Beautifully unforgettable moments.",
  shortDescription:
    "NOIRÉ is a contemporary dining destination combining carefully prepared dishes, elegant surroundings and memorable hospitality.",
  address: {
    line1: "48 Marlowe Lane",
    line2: "Arts District",
    city: "Portland, OR 97209",
    country: "United States",
  },
  phone: "+1 (503) 555-0148",
  phoneHref: "+15035550148",
  email: "hello@noire-restaurant.com",
  // WhatsApp uses the international format without + or spaces.
  whatsappNumber: "15035550148",
  whatsappMessage: "Hello NOIRÉ, I would like to ask about reserving a table.",
  hours: [
    { days: "Tuesday – Thursday", time: "5:00 PM – 10:00 PM" },
    { days: "Friday – Saturday", time: "5:00 PM – 11:00 PM" },
    { days: "Sunday", time: "11:00 AM – 9:00 PM" },
    { days: "Monday", time: "Closed" },
  ],
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
  // Map embed: replace with a real Google Maps embed URL when going live.
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-122.686%2C45.523%2C-122.672%2C45.531&layer=mapnik",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Portfolio credit shown in the footer. Replace with your own name / site.
export const creator = {
  name: "Subit Biswas",
  href: "https://subit.site/", // e.g. "https://subit.site/" — leave empty for plain text
};