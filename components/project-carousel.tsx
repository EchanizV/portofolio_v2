import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const GRID_LIMIT = 4;

function cardStep(track: HTMLUListElement) {
  const [first, second] = track.children;
  return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
}

export function ProjectCarousel({ children }: { children: ReactNode[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(0);
  const [visible, setVisible] = useState(GRID_LIMIT);
  const count = children.length;

  useEffect(() => {
    const row = track.current!;

    // Le défilement natif et la largeur réelle des cartes déterminent la plage affichée.
    function syncRange() {
      const step = cardStep(row);
      if (!step) return;
      const lastStart = Math.round((row.scrollWidth - row.clientWidth) / step);
      setStart(Math.max(0, Math.min(lastStart, Math.round(row.scrollLeft / step))));
      setVisible(count - lastStart);
    }

    const observer = new ResizeObserver(syncRange);
    observer.observe(row);
    row.addEventListener("scroll", syncRange);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", syncRange);
    };
  }, [count]);

  function move(direction: number) {
    const row = track.current!;
    row.scrollTo({ left: (start + direction) * cardStep(row) });
  }

  return (
    <div role="group" aria-roledescription="carrousel" aria-labelledby="projects-heading">
      <ul
        ref={track}
        className="project-cards grid carousel"
        id="project-track"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          const item = (event.target as HTMLElement).closest("li");
          const next =
            event.key === "ArrowRight" ? item?.nextElementSibling : item?.previousElementSibling;
          next?.querySelector("button")?.focus();
        }}
      >
        {children}
      </ul>
      <div className="carousel-controls">
        <button
          type="button"
          className="round"
          aria-label="Projet précédent"
          aria-controls="project-track"
          disabled={start === 0}
          onClick={() => move(-1)}
        >
          <ChevronLeft size={20} />
        </button>
        <span role="status" aria-atomic="true">
          <span className="sr-only">Projets </span>
          {start + 1} – {start + visible} sur {count}
        </span>
        <button
          type="button"
          className="round"
          aria-label="Projet suivant"
          aria-controls="project-track"
          disabled={start + visible >= count}
          onClick={() => move(1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
