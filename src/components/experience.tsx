"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Cursor } from "./cursor";

const RAIL = [
  ["about", "01"],
  ["process", "02"],
  ["partners", "03"],
  ["matcher", "04"],
  ["businesses", "05"],
  ["cases", "06"],
  ["support", "07"],
  ["contact", "08"],
] as const;

const GLYPHS = "░▒▓#★+coffee".split("");
const REVEAL_DELAY = 1.05;

export function Experience() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 900);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return () => window.clearTimeout(timer);

    gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
    CustomEase.create("coffee", "M0,0 C0.16,1 0.3,1 1,1");

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    let frame = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    const splits: SplitText[] = [];
    const cleanups: Array<() => void> = [];

    const context = gsap.context(() => {
      const heroHeading = document.querySelector<HTMLElement>(".hero h1");
      const heroSplit = heroHeading ? new SplitText(heroHeading, { type: "chars,words,lines", linesClass: "kLine" }) : null;
      if (heroSplit) splits.push(heroSplit);

      const loaderMark = document.querySelector<HTMLElement>(".loaderMark");
      const markSplit = loaderMark ? new SplitText(loaderMark, { type: "chars", charsClass: "mChar" }) : null;
      if (markSplit) splits.push(markSplit);
      if (markSplit) gsap.from(markSplit.chars, { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.5, ease: "coffee" });

      const counter = { value: 0 };
      const countEl = document.querySelector<HTMLElement>(".loaderCount");
      gsap.to(counter, { value: 100, duration: 0.85, ease: "power1.inOut", onUpdate: () => { if (countEl) countEl.textContent = String(Math.round(counter.value)).padStart(3, "0"); } });
      gsap.to(".loaderBar i", { scaleX: 1, duration: 0.85, ease: "power1.inOut" });

      const tl = gsap.timeline({ delay: REVEAL_DELAY });
      tl.from(".nav", { y: -80, opacity: 0, duration: 1, ease: "coffee" })
        .from(".heroCopy .heroBrand, .heroCopy .kicker", { y: 25, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.55");
      if (heroSplit) tl.from(heroSplit.chars, { yPercent: 130, rotateX: -60, opacity: 0, transformPerspective: 500, stagger: 0.018, duration: 1, ease: "coffee" }, "-=0.35");
      tl.from(".heroLead", { y: 30, opacity: 0, duration: 0.7 }, "-=0.6");

      gsap.to(".heroImage", { yPercent: 15, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(".heroCopy", { yPercent: -22, opacity: 0.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "30% top", end: "bottom top", scrub: 1 } });
      gsap.fromTo(".engraving img", { y: 70, rotate: -2, scale: 1.18 }, { y: -45, rotate: 1, scale: 1.18, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.fromTo(".storyImage img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: 1 } });

      document.querySelectorAll(".reveal").forEach((element) => gsap.from(element, { y: 48, opacity: 0, duration: 0.95, ease: "coffee", scrollTrigger: { trigger: element, start: "top 84%", once: true } }));
      document.querySelectorAll(".step").forEach((step) => ScrollTrigger.create({ trigger: step, start: "top 60%", end: "bottom 40%", toggleClass: { targets: step, className: "active" } }));

      // ============================================================
      // Repeatable scroll-based text reveal system — independent of
      // the loader/hero intro timeline above. Replays every pass
      // (forward = play, backward = reverse) via toggleActions.
      // data-reveal="label" | "heading" | "paragraph" | "scrub"
      // ============================================================
      const isMobile = window.matchMedia("(max-width: 600px)").matches;
      const revealEase = "power3.out";
      const paraEase = "power2.out";
      const willChange = (target: gsap.TweenTarget) => ({
        onStart: () => gsap.set(target, { willChange: "transform, opacity, filter" }),
        onComplete: () => gsap.set(target, { willChange: "auto" }),
        onReverseComplete: () => gsap.set(target, { willChange: "auto" }),
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="label"]').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: isMobile ? 14 : 25, filter: `blur(${isMobile ? 4 : 8}px)` },
          {
            opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, ease: revealEase,
            ...willChange(el),
            scrollTrigger: { trigger: el, start: "top 88%", end: "top 60%", toggleActions: "play reverse play reverse" },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="paragraph"]').forEach((el) => {
        gsap.fromTo(el,
          { opacity: 0, y: isMobile ? 16 : 30, filter: `blur(${isMobile ? 3 : 6}px)` },
          {
            opacity: 1, y: 0, filter: "blur(0px)", duration: 0.9, ease: paraEase,
            ...willChange(el),
            scrollTrigger: { trigger: el, start: "top 88%", end: "top 55%", toggleActions: "play reverse play reverse" },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="heading"]').forEach((heading) => {
        const split = new SplitText(heading, { type: "lines", mask: "lines", linesClass: "revealLine" });
        splits.push(split);
        gsap.fromTo(split.lines,
          { yPercent: isMobile ? 70 : 100, opacity: 0, filter: `blur(${isMobile ? 8 : 14}px)` },
          {
            yPercent: 0, opacity: 1, filter: "blur(0px)", duration: 0.95, ease: revealEase, stagger: 0.11,
            ...willChange(split.lines),
            scrollTrigger: { trigger: heading, start: "top 85%", end: "top 50%", toggleActions: "play reverse play reverse" },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="scrub"]').forEach((heading) => {
        const split = new SplitText(heading, { type: "lines", mask: "lines", linesClass: "revealLine" });
        splits.push(split);
        gsap.fromTo(split.lines,
          { yPercent: isMobile ? 70 : 100, opacity: 0, filter: `blur(${isMobile ? 8 : 14}px)` },
          {
            yPercent: 0, opacity: 1, filter: "blur(0px)", ease: "none", stagger: 0.11,
            scrollTrigger: { trigger: heading, start: "top 92%", end: "top 45%", scrub: 0.9 },
          }
        );
      });

      const manifestoText = document.querySelector<HTMLElement>(".manifestoText");
      if (manifestoText) {
        const wordSplit = new SplitText(manifestoText, { type: "words", wordsClass: "mWord" });
        splits.push(wordSplit);
        ScrollTrigger.create({
          trigger: ".manifesto",
          start: "top 75%",
          once: true,
          onEnter: () => {
            wordSplit.words.forEach((word, index) => {
              const original = word.textContent ?? "";
              gsap.delayedCall(index * 0.045, () => {
                let iterations = 0;
                const id = window.setInterval(() => {
                  word.textContent = original.split("").map((ch, idx) => (idx < iterations ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join("");
                  iterations += 1;
                  if (iterations > original.length) { window.clearInterval(id); word.textContent = original; }
                }, 28);
                gsap.to(word, { color: "var(--ink)", duration: 0.4, ease: "coffee" });
              });
            });
          },
        });
      }

      document.querySelectorAll<HTMLElement>(".wipe").forEach((wrap) => {
        const curtain = wrap.querySelector<HTMLElement>(".wipeCurtain");
        if (!curtain) return;
        gsap.fromTo(curtain, { scaleX: 1 }, { scaleX: 0, transformOrigin: "right", duration: 1.1, ease: "coffee", scrollTrigger: { trigger: wrap, start: "top 78%", once: true } });
      });

      const stepsLine = document.querySelector(".stepsLine line");
      if (stepsLine) {
        gsap.set(stepsLine, { drawSVG: "0%" });
        gsap.to(stepsLine, { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: ".steps", start: "top 75%", end: "bottom 75%", scrub: 1 } });
      }

      RAIL.forEach(([id]) => {
        const section = document.getElementById(id);
        const dot = document.querySelector<HTMLElement>(`.railDot[data-target="${id}"]`);
        if (!section || !dot) return;
        ScrollTrigger.create({ trigger: section, start: "top 55%", end: "bottom 55%", toggleClass: { targets: dot, className: "active" } });
      });

      document.querySelectorAll<HTMLElement>(".railDot").forEach((dot) => {
        const onClick = () => lenis.scrollTo(`#${dot.dataset.target}`, { duration: 1.2 });
        dot.addEventListener("click", onClick);
        cleanups.push(() => dot.removeEventListener("click", onClick));
      });

      if (finePointer) {
        document.querySelectorAll<HTMLElement>(".button").forEach((btn) => {
          const moveX = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
          const moveY = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });
          const onMove = (event: PointerEvent) => {
            const rect = btn.getBoundingClientRect();
            moveX((event.clientX - rect.left - rect.width / 2) * 0.35);
            moveY((event.clientY - rect.top - rect.height / 2) * 0.35);
          };
          const onLeave = () => { moveX(0); moveY(0); };
          btn.addEventListener("pointermove", onMove);
          btn.addEventListener("pointerleave", onLeave);
          cleanups.push(() => { btn.removeEventListener("pointermove", onMove); btn.removeEventListener("pointerleave", onLeave); });
        });
      }
    });

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
      splits.forEach((split) => split.revert());
      lenis.destroy();
      context.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <div className={`loader ${ready ? "done" : ""}`}>
        <div className="loaderInner">
          <strong className="loaderMark">COFFEE&apos;IN BEANS</strong>
          <div className="loaderBar"><i /></div>
          <span className="loaderCount">000</span>
        </div>
      </div>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <nav className="rail" aria-hidden="true">
        {RAIL.map(([id, no]) => (
          <button key={id} className="railDot" data-target={id} type="button"><span>{no}</span></button>
        ))}
      </nav>
    </>
  );
}
