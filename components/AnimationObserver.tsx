"use client";

import { useEffect } from "react";

export function AnimationObserver() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const section = entry.target as HTMLElement;
          section.classList.add("is-visible");

          const staggerItems = Array.from(
            section.querySelectorAll<HTMLElement>(".stagger-item"),
          );
          staggerItems.forEach((item, index) => {
            item.style.setProperty("--stagger-delay", `${index * 70}ms`);
            item.classList.add("is-visible");
          });

          observer.unobserve(section);
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
