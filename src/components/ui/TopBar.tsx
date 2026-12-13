"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Moon, Palette, Sun } from "@phosphor-icons/react";

const PALETTES = [
  { id: "pond", seed: "#0b57d0", label: "Pond" },
  { id: "plum", seed: "#c2185b", label: "Bloom" },
  { id: "sprout", seed: "#1e8e4a", label: "Sprout" },
  { id: "coral", seed: "#e0322b", label: "Coral" },
  { id: "amber", seed: "#c47400", label: "Amber" },
] as const;

type PaletteId = (typeof PALETTES)[number]["id"];
type Mode = "light" | "dark";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export const GITHUB_AVATAR = "https://github.com/na-ive.png";

export function FlowerMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    // Cropped viewBox: the flower path's own bbox is x 10..90, y 4..84,
    // so "10 4 80 80" makes the flower fill the box and sit exactly
    // centred. With "0 0 100 100" it sat 6% high, throwing off every
    // centred icon and making spinning flowers wobble on their axis.
    <svg viewBox="10 4 80 80" className={className} fill="currentColor" aria-hidden="true">
      <path d="M50 4c6 0 9 6 15 7s12-2 16 2 1 10 2 16 7 9 7 15-6 9-7 15 2 12-2 16-10 1-16 2-9 7-15 7-9-6-15-7-12 2-16-2-1-10-2-16-7-9-7-15 6-9 7-15-2-12 2-16 10-1 16-2 9-7 15-7z" />
    </svg>
  );
}

export function TopBar() {
  const [palette, setPalette] = useState<PaletteId>("pond");
  const [mode, setMode] = useState<Mode>("light");
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);
  const currentSeed = PALETTES.find((p) => p.id === palette)?.seed ?? PALETTES[0].seed;

  useEffect(() => {
    const root = document.documentElement;
    const p = (root.dataset.palette as PaletteId | undefined) ?? "pond";
    const m = (root.dataset.mode as Mode | undefined) ?? "light";
    setPalette(PALETTES.some((x) => x.id === p) ? p : "pond");
    setMode(m === "dark" ? "dark" : "light");
  }, []);

  const applyPalette = (id: PaletteId) => {
    setPalette(id);
    document.documentElement.dataset.palette = id;
    try {
      localStorage.setItem("na-palette", id);
    } catch {}
  };

  const applyMode = (next: Mode) => {
    setMode(next);
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem("na-mode", next);
    } catch {}
  };

  // Close the theme popup on outside click or Escape
  useEffect(() => {
    if (!themeOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setThemeOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [themeOpen]);

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        {/* Logo: initials placeholder in a squircle, plus the full name */}
        <a href="#" className="flex min-h-11 shrink-0 items-center gap-2.5 rounded-full" aria-label="Naufal Ammar, back to top">
          <span
            className="grid h-10 w-10 shrink-0 place-items-center rounded-[14px] bg-primary-container text-sm font-bold text-on-primary-container"
            aria-hidden="true"
          >
            NA
          </span>
          <span className="text-base font-semibold tracking-tight text-on-surface">Naufal Ammar</span>
        </a>

        {/* Nav pills (desktop) */}
        <nav aria-label="Sections" className="hidden flex-1 justify-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-on-surface-variant transition-all duration-300 ease-emph hover:bg-surface-container-high hover:text-on-surface active:scale-95"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex-1 lg:hidden" />

        {/* Theme controls, tucked into one popup behind a palette icon.
            The small dot on the button shows the active colour at a glance. */}
        <div className="relative" ref={themeRef}>
          <button
            type="button"
            onClick={() => setThemeOpen((v) => !v)}
            aria-haspopup="dialog"
            aria-expanded={themeOpen}
            aria-label="Theme settings"
            className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-container-high text-on-surface-variant transition-all duration-300 ease-emph hover:bg-surface-container-highest active:scale-95"
          >
            <Palette className="h-5 w-5" aria-hidden="true" />
            <span
              className="absolute right-1 bottom-1 h-2.5 w-2.5 rounded-full ring-2 ring-surface"
              style={{ backgroundColor: currentSeed }}
              aria-hidden="true"
            />
          </button>

          {themeOpen && (
            <div
              role="dialog"
              aria-label="Theme settings"
              className="animate-popup absolute top-[calc(100%+8px)] right-0 z-50 w-72 max-w-[calc(100vw-2rem)] rounded-[24px] bg-surface-container-low p-4 shadow-[0_16px_48px_-16px_rgb(0_0_0/0.35)]"
            >
              <p className="mb-2 text-xs font-semibold tracking-widest text-on-surface-variant uppercase">Mode</p>
              <div className="relative flex gap-1 rounded-full bg-surface-container-high p-1" role="group" aria-label="Colour mode">
                {/* Sliding active indicator (like the reference segmented
                    control): one primary pill that travels between the
                    two segments instead of each segment flashing its
                    own background on and off. */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-1 h-10 w-[calc(50%-6px)] rounded-full bg-primary transition-transform duration-300 ease-emph motion-reduce:transition-none ${
                    mode === "dark" ? "translate-x-[calc(100%+4px)]" : "translate-x-0"
                  }`}
                />
                <button
                  type="button"
                  aria-pressed={mode === "light"}
                  onClick={() => applyMode("light")}
                  className={`relative z-10 inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-300 ease-emph ${
                    mode === "light" ? "text-on-primary" : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <Sun className="h-4 w-4" aria-hidden="true" />
                  Light
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "dark"}
                  onClick={() => applyMode("dark")}
                  className={`relative z-10 inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-300 ease-emph ${
                    mode === "dark" ? "text-on-primary" : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  Dark
                </button>
              </div>

              <p className="mt-5 mb-2 text-xs font-semibold tracking-widest text-on-surface-variant uppercase">Colour</p>
              <div className="flex items-center justify-between" role="group" aria-label="Theme colour">
                {PALETTES.map((p) => {
                  const active = palette === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      title={p.label}
                      aria-label={`Theme colour: ${p.label}`}
                      aria-pressed={active}
                      onClick={() => applyPalette(p.id)}
                      style={{ backgroundColor: p.seed }}
                      className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-[box-shadow,transform,background-color] duration-500 ease-emph hover:scale-110 active:scale-90 ${
                        active
                          ? "shadow-[0_0_0_2px_var(--surface-container-low),0_0_0_4px_var(--on-surface)]"
                          : "shadow-[0_0_0_2px_transparent,0_0_0_4px_transparent]"
                      }`}
                    >
                      <span
                        className={`grid place-items-center transition-all duration-500 ease-emph ${
                          active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                        }`}
                      >
                        <Check className="h-4 w-4" weight="bold" aria-hidden="true" />
                      </span>
                      <span className="sr-only">{p.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
