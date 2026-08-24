"use client";

import { useEffect } from "react";

const FONT_HREFS = [
  "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;900&display=swap",
  "https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,100..700,0..1,0&display=swap",
];

export function FontLinks() {
  useEffect(() => {
    FONT_HREFS.forEach((href) => {
      if (document.querySelector(`link[data-wiquia-font="${href}"]`)) return;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.setAttribute("data-wiquia-font", href);
      document.head.appendChild(link);
    });
  }, []);

  return null;
}
