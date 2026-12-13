"use client";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  lines: string[];
}

export function HowIWork({ lines }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !container.current) return;

    const ctx = gsap.context(() => {
      const lineEls = gsap.utils.toArray<HTMLElement>(".story-line");
      lineEls.forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0.12, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              end: "top 55%",
              scrub: true,
            },
          },
        );
      });
    }, container);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={container}
      id="process"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mb-14 md:mb-20" data-reveal>
        <span className="inline-flex h-8 items-center rounded-lg bg-tertiary-container px-3 text-xs font-semibold tracking-widest text-on-tertiary-container uppercase transition-colors duration-500">
          How I work
        </span>
        <h2 className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight text-on-surface md:text-5xl">
          No grand plan.<br />Just iterate until it works.
        </h2>
      </div>

      <ol className="flex max-w-3xl flex-col">
        {lines.map((line, i) => (
          <li
            key={i}
            className="story-line flex items-start gap-4 border-b border-outline-variant py-6 last:border-b-0 md:gap-6 md:py-8"
          >
            <span className="mt-[14px] h-2.5 w-2.5 shrink-0 rounded-full bg-primary md:mt-[22px]" aria-hidden="true" />
            <p className="text-2xl leading-snug font-semibold tracking-tight text-on-surface md:text-4xl">
              {line}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
