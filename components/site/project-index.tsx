import type { CSSProperties } from "react";
import { Arrow } from "@/components/site/arrow";
import type { Project } from "@/content/projects";

/*
  Every project by name, before the scroll goes through them one at a time.

  The shots run to many screens, on a phone most of all, so this is the way to
  see the whole list at once and go straight to one. A plain list in the
  site's own type: no tiles, no filters, no pictures.
*/
export function ProjectIndex({ projects }: { projects: Project[] }) {
  return (
    <ol className="rise border-t border-line" style={{ "--d": 380 } as CSSProperties}>
      {projects.map((p) => (
        <li key={p.brand} className="border-b border-line">
          <a href={`#${p.brand}`} className="group flex min-h-12 items-center justify-between gap-4 py-2.5">
            <span className="font-display text-[15px] font-bold leading-6 tracking-[-0.01em] text-ink group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4 sm:text-[17px]">
              {p.name}
            </span>
            <span className="flex items-center gap-3 text-right font-sans text-[14px] leading-5 text-secondary sm:text-[15px]">
              {p.kind === "Client work" ? `${p.what} for a client` : p.what}
              <span className="row-arrow shrink-0 text-[15px] text-ink max-sm:hidden">
                <Arrow dir="down" />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
