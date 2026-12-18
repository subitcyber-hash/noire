import { useEffect } from "react";

interface SeoOptions {
  title: string;
  description: string;
  image?: string;
}

const DEFAULT_TITLE = "NOIRÉ — An Experience Beyond Taste";
const DEFAULT_DESCRIPTION =
  "NOIRÉ is a premium contemporary restaurant. Thoughtfully crafted cuisine, exceptional ingredients and an atmosphere made for unforgettable moments.";

function setMeta(key: "name" | "property", value: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(key, value);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Page titles and descriptions without a router dependency.
export function useSeo({ title, description, image }: SeoOptions) {
  useEffect(() => {
    const fullTitle = title === DEFAULT_TITLE ? title : `${title} | NOIRÉ`;
    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    if (image) {
      setMeta("property", "og:image", image);
      setMeta("name", "twitter:image", image);
    }
  }, [title, description, image]);
}

export { DEFAULT_TITLE, DEFAULT_DESCRIPTION };
