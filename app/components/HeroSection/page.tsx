"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const roleRef = useRef<HTMLHeadingElement | null>(null);
  const buttonsRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      /* ---------------------------
         TEXT SPLIT (DIY)
      ---------------------------- */
      const splitText = (el: HTMLElement) => {
        const text = el.innerText;
        el.innerHTML = text
          .split("")
          .map(
            (char) =>
              `<span class="inline-block will-change-transform">${char === " " ? "&nbsp;" : char}</span>`
          )
          .join("");
        return el.querySelectorAll("span");
      };

      const nameChars = nameRef.current
        ? splitText(nameRef.current)
        : [];
      const roleChars = roleRef.current
        ? splitText(roleRef.current)
        : [];

      /* ---------------------------
         INTRO TIMELINE
      ---------------------------- */
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(nameChars, {
        y: 80,
        opacity: 0,
        rotateX: 90,
        stagger: 0.04,
        duration: 0.8,
      })
        .from(
          roleChars,
          {
            y: 40,
            opacity: 0,
            stagger: 0.03,
            duration: 0.6,
          },
          "-=0.4"
        )
        .from(
          buttonsRef.current,
          {
            y: 30,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3"
        );

      /* ---------------------------
         BUTTON HOVER (MAGNETIC)
      ---------------------------- */
      const buttons =
        buttonsRef.current?.querySelectorAll("button") ?? [];

      buttons.forEach((btn) => {
        const hoverTl = gsap.timeline({ paused: true });

        hoverTl.to(btn, {
          scale: 1.08,
          duration: 0.3,
          ease: "power3.out",
        });

        btn.addEventListener("mouseenter", () => hoverTl.play());
        btn.addEventListener("mouseleave", () => hoverTl.reverse());
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/2 h-[400px] w-[400px]
                        -translate-x-1/2 rounded-full
                        bg-cyan-500/20 blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 h-[300px] w-[300px]
                        rounded-full bg-purple-500/20 blur-[120px]" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <span className="inline-block px-4 py-1 rounded-full
                           border border-white/10 bg-white/5
                           backdrop-blur-md text-sm text-gray-300">
            👋 Hi, I’m Dinesh
          </span>

          {/* NAME */}
          <h1
            ref={nameRef}
            className="text-5xl md:text-6xl font-bold font-mono
                       bg-linear-to-r from-cyan-400 to-purple-500
                       bg-clip-text text-transparent"
          >
            {"<Dinesh />"}
          </h1>

          {/* ROLE */}
          <h2
            ref={roleRef}
            className="text-2xl md:text-3xl font-semibold text-white"
          >
            Full Stack Developer
          </h2>

          <p className="text-gray-400 max-w-md">
            I build fast, scalable, and visually polished web applications
            with modern technologies.
          </p>

          {/* CTA */}
          <div ref={buttonsRef} className="flex gap-4 pt-4">
            <button
              className="px-6 py-3 rounded-full font-medium text-black
                         bg-linear-to-r from-cyan-400 to-purple-500"
            >
              View Projects
            </button>

            <button
              className="px-6 py-3 rounded-full font-medium text-white
                         border border-white/20 bg-white/5 backdrop-blur-md"
            >
              Resume
            </button>
          </div>

          {/* STATUS */}
          <div className="flex items-center gap-4 text-sm text-gray-400 pt-4">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Open to Work
            </span>
            <span>⚡ Next.js • React • Node • MongoDB</span>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative flex justify-center">
          <div className="h-[300px] w-[300px] rounded-full
                          bg-linear-to-r from-cyan-400 to-purple-500
                          blur-3xl opacity-30 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
