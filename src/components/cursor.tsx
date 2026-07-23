"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = dotRef.current;
    if (!fine || reduced || !el) return;

    const moveX = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const moveY = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });

    const setState = (state: string, label?: string) => {
      el.dataset.state = state;
      if (labelRef.current) labelRef.current.textContent = label ?? "";
    };

    const onMove = (event: PointerEvent) => {
      moveX(event.clientX);
      moveY(event.clientY);
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      const tagged = target.closest<HTMLElement>("[data-cursor]");
      if (tagged) { setState(tagged.dataset.cursor ?? "hover", tagged.dataset.cursorLabel); return; }
      if (target.closest("a, button")) { setState("hover"); return; }
      if (target.closest(".wipe")) { setState("view"); return; }
      setState("default");
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerover", onOver);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
    };
  }, []);

  return (
    <div className="cursor" ref={dotRef} aria-hidden="true">
      <span ref={labelRef} />
    </div>
  );
}
