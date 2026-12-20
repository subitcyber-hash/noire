// Central image registry — all photos live in public/images and are served
// from your own site. To change a photo, replace the file (same name) or edit
// the path below.
const img = (name: string) => `/images/${name}.jpg`;

export const images = {
  heroDining: img("hero"),
  philosophyKitchen: img("kitchen"),
  philosophyTable: img("ingredients"),
  gallery: [
    { src: img("gallery-1"), alt: "A window table set for two with a view over the valley" },
    { src: img("gallery-2"), alt: "Wine glasses hanging above the bar in warm light" },
    { src: img("gallery-3"), alt: "Slow-cooked lamb shank served on a brass platter" },
    { src: img("gallery-4"), alt: "A bowl of fattoush passed across the table" },
    { src: img("gallery-5"), alt: "Crisp spring rolls with two dipping sauces" },
    { src: img("gallery-6"), alt: "A tray of wine poured at the bar" },
  ],
  about: {
    intro: img("about-intro"),
    ingredients: img("gallery-4"),
    chef: img("gallery-3"),
    gallery: [
      { src: img("ingredients"), alt: "A long dining table laid for a private gathering" },
      { src: img("header"), alt: "Two glasses of white wine on a dark bar top" },
      { src: img("gallery-1"), alt: "A quiet window table at golden hour" },
      { src: img("hero"), alt: "The dining room at full evening service" },
    ],
  },
  reservation: img("header"),
  contact: img("header"),
};
