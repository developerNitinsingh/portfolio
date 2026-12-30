"use client";

import { useEffect, useRef, useState } from "react";

function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    const update = () => setEnabled(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("cursor-hover");
      return undefined;
    }
    const ring = ringRef.current,
      dot = dotRef.current;
    if (!ring || !dot) return undefined;
    const move = (event: PointerEvent) => {
      const transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
      ring.style.transform = transform;
      dot.style.transform = transform;
    };
    const onOver = (event: PointerEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("a, button, input, textarea")
      )
        document.body.classList.add("cursor-hover");
    };
    const onOut = () => document.body.classList.remove("cursor-hover");
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className="cursor-ring absolute left-0 top-0 h-10 w-10 rounded-full border border-[rgba(200,241,53,0.7)] opacity-60 transition-all duration-200"
      />
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-2 w-2 rounded-full bg-[var(--color-acid)] mix-blend-difference"
      />
    </div>
  );
}

export default CustomCursor;
