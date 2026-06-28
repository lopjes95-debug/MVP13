"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";

export default function GateAnimation() {
  useLayoutEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    /* ───────── RUMBLE ───────── */
    tl.to(".gate-left, .gate-right", {
      duration: 0.4,
      onStart: () => {
        document.querySelector(".gate-left")?.classList.add("rumble");
        document.querySelector(".gate-right")?.classList.add("rumble");
      }
    }, 0);

    /* ───────── SPARKS ───────── */
    tl.fromTo(".sparks", {
      opacity: 0
    }, {
      opacity: 1,
      duration: 0.4
    }, 0.2);

    // Create spark particles
    for (let i = 0; i < 20; i++) {
      const spark = document.createElement("div");
      spark.className = "spark";
      spark.style.left = `${50 + (Math.random() * 40 - 20)}%`;
      spark.style.top = `${50 + (Math.random() * 40 - 20)}%`;
      document.querySelector(".sparks")?.appendChild(spark);

      gsap.fromTo(spark, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1
      }, {
        opacity: 0,
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        scale: 0.2,
        duration: 1.2,
        ease: "power2.out"
      });
    }

    /* ───────── GATE SPLIT ───────── */
    tl.to(".gate-left", { x: "-100%", duration: 2.2 }, 0.4);
    tl.to(".gate-right", { x: "100%", duration: 2.2 }, 0.4);

    /* ───────── LIGHT BURST ───────── */
    tl.fromTo(".light-burst", {
      opacity: 0,
      scale: 0.5
    }, {
      opacity: 0.4,
      scale: 1.2,
      duration: 1.8
    }, 0.6);

    /* ───────── FOG ───────── */
    tl.fromTo(".fog-layer", { opacity: 0 }, { opacity: 0.25, duration: 2 }, 1.0);

    /* ───────── EMBERS ───────── */
    tl.fromTo(".embers", { opacity: 0, y: 40 }, { opacity: 0.15, y: 0, duration: 2.4 }, 1.4);

    /* ───────── TITLE ───────── */
    tl.fromTo(".title", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.4 }, 1.8);

    /* ───────── SUBTITLE ───────── */
    tl.fromTo(".subtitle", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.4 }, 2.2);

    /* ───────── PANEL ───────── */
    tl.fromTo(".gate-panel", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.4 }, 2.6);

    /* ───────── BUTTON ───────── */
    tl.fromTo(".enter-btn", { opacity: 0, y: 40, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1.4 }, 3.0);

  }, []);

  return (
    <>
      <div className="gate-left absolute top-0 left-0 w-1/2 h-full bg-black/90 backdrop-blur-sm"></div>
      <div className="gate-right absolute top-0 right-0 w-1/2 h-full bg-black/90 backdrop-blur-sm"></div>

      <div className="sparks absolute inset-0"></div>

      <div className="light-burst absolute inset-0 pointer-events-none"></div>
      <div className="fog-layer absolute inset-0 pointer-events-none"></div>
      <div className="embers absolute inset-0 pointer-events-none"></div>
    </>
  );
}
