import { useEffect, useRef } from "react";

// Adds `is-visible` to every `.reveal` element inside the section once it
// scrolls into view. A MutationObserver also picks up `.reveal` elements that
// mount later (tab switches, conditional blocks), which would otherwise stay
// at opacity 0 forever.
export function useReveal<T extends HTMLElement>(): React.RefObject<T> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      root.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (seen.has(el) || el.classList.contains("is-visible")) return;
        seen.add(el);
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);

  return ref as React.RefObject<T>;
}
