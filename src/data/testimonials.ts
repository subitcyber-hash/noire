export interface Testimonial {
  quote: string;
  name: string;
  detail: string;
}

// Sample testimonials for template demonstration purposes.
// These are illustrative examples, not verified customer reviews.
export const testimonials: Testimonial[] = [
  {
    quote:
      "From the first amuse-bouche to the final petit four, the evening felt choreographed. The lamb shank alone is worth the trip across town.",
    name: "Amara Delacroix",
    detail: "Sample testimonial — Food writer",
  },
  {
    quote:
      "We came for an anniversary and left already planning our next visit. The room glows, the staff anticipate everything, and the pacing is perfect.",
    name: "Julian Mercer",
    detail: "Sample testimonial — Guest since 2023",
  },
  {
    quote:
      "NOIRÉ manages the rare trick of feeling special without feeling stiff. Warm, precise and genuinely memorable.",
    name: "Sofia Lindqvist",
    detail: "Sample testimonial — Hospitality consultant",
  },
];