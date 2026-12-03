"use client";

import { useEffect } from "react";

/**
 * Effets liés au défilement, sans dépendance :
 * - écrit --defil (px) sur <html> pour les parallaxes CSS ;
 * - ajoute data-defile="1" sur <html> dès qu'on quitte le haut de page (en-tête compact) ;
 * - fait avancer la barre de progression [data-progression].
 * Rien n'est animé si l'utilisateur préfère un mouvement réduit.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bar = document.querySelector<HTMLElement>("[data-progression]");
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      root.dataset.defile = y > 40 ? "1" : "0";
      if (!reduce) root.style.setProperty("--defil", `${y}`);
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      root.style.setProperty("--progression", progress.toFixed(4));
      if (bar) bar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      root.style.removeProperty("--defil");
      root.style.removeProperty("--progression");
      delete root.dataset.defile;
    };
  }, []);

  return null;
}
