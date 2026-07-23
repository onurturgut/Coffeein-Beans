"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function Experience() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 900);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return () => window.clearTimeout(timer);

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
    const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    let frame = requestAnimationFrame(raf);
    lenis.on("scroll", ScrollTrigger.update);

    const context = gsap.context(() => {
      gsap.timeline({ delay: 0.25 })
        .from(".nav", { y: -80, opacity: 0, duration: 1, ease: "power4.out" })
        .from(".heroCopy .kicker", { y: 25, opacity: 0, duration: 0.65 }, "-=.55")
        .from(".heroCopy h1", { y: 90, opacity: 0, duration: 1.1, ease: "power4.out" }, "-=.4")
        .from(".heroLead, .actions", { y: 30, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=.65");

      gsap.to(".heroImage", { yPercent: 15, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(".heroCopy", { yPercent: -22, opacity: 0.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "30% top", end: "bottom top", scrub: 1 } });
      gsap.fromTo(".engraving img", { y: 70, rotate: -2 }, { y: -45, rotate: 1, ease: "none", scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: 1 } });
      gsap.fromTo(".storyImage img", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".story", start: "top bottom", end: "bottom top", scrub: 1 } });

      document.querySelectorAll(".reveal").forEach((element) => gsap.from(element, { y: 48, opacity: 0, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 84%", once: true } }));
      document.querySelectorAll(".step").forEach((step) => ScrollTrigger.create({ trigger: step, start: "top 60%", end: "bottom 40%", toggleClass: { targets: step, className: "active" } }));

      const words = document.querySelector(".manifestoText")?.textContent?.trim().split(/\s+/) ?? [];
      const manifesto = document.querySelector(".manifestoText");
      if (manifesto) {
        manifesto.innerHTML = words.map((word) => `<span>${word}</span>`).join(" ");
        gsap.to(".manifestoText span", { color: "#15120f", stagger: 0.08, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top 70%", end: "bottom 45%", scrub: 1 } });
      }

      const media = gsap.matchMedia();
      media.add("(min-width: 901px)", () => {
        const track = document.querySelector<HTMLElement>(".selectionTrack");
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 130);
        gsap.to(track, { x: () => -distance(), ease: "none", scrollTrigger: { trigger: ".selection", start: "top top", end: () => `+=${distance() + 800}`, pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: (self) => gsap.set(".selectionProgress i", { scaleX: self.progress }) } });
      });
    });

    return () => { window.clearTimeout(timer); cancelAnimationFrame(frame); lenis.destroy(); context.revert(); ScrollTrigger.getAll().forEach((trigger) => trigger.kill()); };
  }, []);

  return (
    <>
      <div className={`loader ${ready ? "done" : ""}`}><div><span className="loaderBean"/><strong>COFFEE&apos;IN BEANS</strong><i/></div></div>
      <div className="grain" aria-hidden="true" />
    </>
  );
}
