import { useEffect, useState } from "react";
import { Star } from "@phosphor-icons/react";

export function StarCounter({ repo }: { repo: string }) {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    fetch(`https://api.github.com/repos/${repo}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.stargazers_count !== undefined) {
          setStars(data.stargazers_count);
        }
      })
      .catch((err) => console.error("Failed to fetch stars", err));
  }, [repo]);

  if (stars === null) return null;

  return (
    <span className="inline-flex h-8 shrink-0 items-center gap-1.5 text-sm font-semibold text-on-surface-variant">
      <Star weight="fill" className="h-4 w-4 text-primary" aria-hidden="true" />
      <span>{stars}</span>
      <span className="sr-only">GitHub stars</span>
    </span>
  );
}
