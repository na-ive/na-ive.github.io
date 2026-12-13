"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "motion/react";
import { ArrowDown } from "@phosphor-icons/react";
import { FlowerMark } from "../ui/TopBar";

interface Props {
  children?: React.ReactNode;
}

export function Hero({ children }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !container.current) return;

    const ctx = gsap.context(() => {
      // Timed to start as the intro splash slides away (~1.45s)
      gsap.fromTo(
        ".hero-line",
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.11, ease: "power4.out", delay: 1.5 },
      );
      gsap.fromTo(
        ".hero-sub",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", delay: 2 },
      );
      gsap.fromTo(
        ".hero-shape",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, stagger: 0.09, ease: "back.out(1.7)", delay: 1.85 },
      );
    }, container);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={container}
      id="top"
      className="relative mx-auto flex w-full max-w-6xl flex-col justify-center px-4 pt-10 pb-16 sm:px-6 md:min-h-[calc(100svh-4rem)] md:pt-8 md:pb-20"
    >
      {/* Photo cluster on the right (wide screens), following the banner
          reference exactly: a blob-shaped photo with a slowly spinning
          flower centred behind it, petals peeking all around. The
          flower wrapper carries hero-shape so it joins the entrance
          animation; the spin lives on the inner svg so the two
          transforms compose instead of fighting. */}
      {/* The cluster is anchored to this text wrapper, so its centre
          locks to the middle of the headline block itself instead of
          the whole section (which also contains the scroll cue). */}
      <div className="relative z-10 flex flex-col lg:block">
        {/* Cluster only appears from lg up, anchored to the text block.
            Below that it would sit in-flow above the headline, so it
            is hidden entirely instead of taking vertical space there. */}
        <div className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 lg:block" aria-hidden="true">
          <div className="relative grid h-[300px] w-[300px] place-items-center xl:h-[372px] xl:w-[372px]">
            <span className="hero-shape absolute inset-0">
              <FlowerMark className="animate-[spin-slow_30s_linear_infinite] h-full w-full text-[color-mix(in_srgb,var(--tertiary)_60%,white)]" />
            </span>
            {/* Solid colour blob in place of the photo, counter-rotating
                against the flower behind it. The hero-shape wrapper
                carries the entrance scale; the spin lives on the inner
                div so the two transforms compose. */}
            <div className="hero-shape relative z-10 h-[84%] w-[84%]">
              <div
                className="h-full w-full animate-[spin-slow-rev_45s_linear_infinite] bg-primary ring-4 ring-surface"
                style={{ borderRadius: "42% 58% 60% 40% / 45% 42% 58% 55%" }}
              />
              {/* Monogram stays upright while the blob rotates behind it */}
              <span className="absolute inset-0 grid place-items-center">
                <span className="text-[clamp(2.5rem,9vw,6rem)] leading-none font-bold tracking-tight text-on-primary">
                  NA
                </span>
              </span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex max-w-2xl flex-col gap-6 md:gap-7">{children}</div>
      </div>

      <a
        href="#work"
        className="hero-sub group relative z-10 mt-12 inline-flex w-max items-center gap-2 rounded-full text-sm font-medium text-on-surface-variant hover:text-on-surface"
      >
        <span>Scroll to explore</span>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-surface-container-high transition-all duration-300 ease-emph group-hover:translate-y-0.5 group-hover:bg-surface-container-highest">
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </span>
      </a>
    </section>
  );
}
