"use client";
import { useState, useCallback } from "react";
import {
  ArrowUpRight,
  Play,
  Desktop,
  SlidersHorizontal,
  Image as ImageIcon,
  Sparkle,
} from "@phosphor-icons/react";
import { StarCounter } from "../ui/StarCounter";
import { FlowerMark } from "../ui/TopBar";

interface Project {
  id: string;
  data: {
    title: string;
    summary: string;
    repo?: string;
    showStars?: boolean;
    technologies?: string[];
  };
}

const PROJECT_ICONS: Record<string, typeof Play> = {
  naivestream: Play,
  nandoroid: Desktop,
  oneverlay: SlidersHorizontal,
  wallpapers: ImageIcon,
};

export function SelectedWork({ projects }: { projects: Project[] }) {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());

  const handleImageLoad = useCallback((id: string) => {
    setLoadedImages(prev => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  return (
    <section id="work" className="relative mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 md:py-28">
      <div className="mb-10 md:mb-14" data-reveal>
        <span className="inline-flex h-8 items-center rounded-lg bg-primary-container px-3 text-xs font-semibold tracking-widest text-on-primary-container uppercase">
          Selected work
        </span>
        <h2 className="mt-5 max-w-[24ch] text-4xl leading-[1.1] font-bold tracking-tight text-on-surface md:text-5xl">
          Small ideas, grown into complete systems.
        </h2>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-on-surface-variant md:text-lg">
          Experiments that started as something I needed myself. Then they
          kept getting tested, refined, and connected to everything else.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
        {projects.map((project, i) => {
          const Icon = PROJECT_ICONS[project.id] ?? Sparkle;
          return (
            <article
              key={project.id}
              data-reveal
              style={{ transitionDelay: `${(i % 2) * 90}ms` }}
              className="group flex flex-col rounded-[28px] bg-surface-container-high p-3 transition-all duration-500 ease-emph hover:-translate-y-1 hover:rounded-[32px] hover:bg-surface-container-highest sm:p-4"
            >
              {/* Media first, inset from the card edge. Screenshots are
                  top-aligned so app UI stays readable instead of centred crops. */}
              <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-surface-container">
                {!loadedImages.has(project.id) && <div className="skeleton absolute inset-0 z-10" />}
                <img
                  src={`/images/${project.id}.png`}
                  alt={project.data.title}
                  loading={i === 0 ? "eager" : "lazy"}
                  onLoad={() => handleImageLoad(project.id)}
                  onError={() => handleImageLoad(project.id)}
                  ref={el => { if (el?.complete) handleImageLoad(project.id); }}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-emph group-hover:scale-[1.02] ${loadedImages.has(project.id) ? "opacity-100" : "opacity-0"}`}
                />
              </div>

              <div className="flex flex-1 flex-col px-2 pt-5 sm:px-3">
                {/* Badge, title, and a tonal arrow button in one row */}
                <div className="flex items-center gap-3">
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center" aria-hidden="true">
                    <FlowerMark className="absolute inset-0 h-full w-full text-primary transition-transform duration-700 ease-emph group-hover:rotate-45" />
                    <Icon className="relative z-10 h-5 w-5 text-on-primary" />
                  </span>
                  <h3 className="min-w-0 flex-1 text-[1.35rem] leading-tight font-bold tracking-tight text-on-surface">
                    {project.data.title}
                  </h3>
                  {project.data.repo && (
                    <a
                      href={`https://github.com/${project.data.repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.data.title} on GitHub`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface-container text-on-surface-variant transition-all duration-300 ease-emph hover:bg-primary hover:text-on-primary active:scale-95"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="mt-3 text-base leading-relaxed text-on-surface-variant">
                  {project.data.summary}
                </p>

                {/* Tech chips left, stars right */}
                <div className="mt-auto flex items-center justify-between gap-3 pt-6 pb-1">
                  <div className="flex flex-wrap gap-2">
                    {project.data.technologies?.map(tech => (
                      <span
                        key={tech}
                        className="inline-flex h-8 items-center rounded-[8px] bg-primary-container px-3 text-sm font-medium text-on-primary-container"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.data.showStars && project.data.repo && (
                    <StarCounter repo={project.data.repo} />
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
