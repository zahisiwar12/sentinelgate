"use client";

import { useRef, type ReactNode } from "react";

/** Halo doré qui suit doucement le pointeur (souris uniquement, désactivé en mouvement réduit). */
export default function PointerGlow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    el.style.setProperty("--go", "1");
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => ref.current?.style.setProperty("--go", "0")}
      className={`relative ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-1000"
        style={{
          opacity: "var(--go, 0)",
          background:
            "radial-gradient(28rem circle at var(--gx, 50%) var(--gy, 50%), var(--lueur-or), transparent 65%)",
        }}
      />
      {children}
    </div>
  );
}
