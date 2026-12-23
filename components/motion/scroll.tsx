"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
  Scroll is the timeline.

  `Shot` turns scroll position into one CSS variable on the panel that settles
  (`[data-settle]`), which is styled as a pure function of it. No state lives
  between frames and nothing re-renders.

  The held stage for FBI's screens is in `stage.tsx`.
*/

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function onScroll(update: () => void) {
  let frame = 0;
  const tick = () => {
    if (!frame)
      frame = requestAnimationFrame(() => {
        frame = 0;
        update();
      });
  };
  update();
  window.addEventListener("scroll", tick, { passive: true });
  window.addEventListener("resize", tick);
  return () => {
    window.removeEventListener("scroll", tick);
    window.removeEventListener("resize", tick);
    cancelAnimationFrame(frame);
  };
}

/**
 * A shot that arrives. As the section scrolls up into view, `--e` runs from 0
 * to 1 (the camera settling on it), and once it is properly in view the
 * section gets `data-in`, which lets the type and the screens inside make
 * their entrance. See the "shots" block in `app/globals.css`.
 *
 * On a phone or tablet the panel does not settle: it is several screens tall
 * there, and rescaling all of it on every frame of a touch scroll stutters. The
 * type and the screens still arrive.
 */
export function Shot({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "true";

    /* In view once its top is above the line at 72% of the window, or already past it. */
    const arrive = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        el.dataset.in = "true";
        arrive.disconnect();
      },
      { rootMargin: "0px 0px -28% 0px" },
    );
    arrive.observe(el);

    const panel = el.querySelector<HTMLElement>("[data-settle]");
    const desk = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    let stop = () => {};
    const follow = () => {
      stop();
      stop = () => {};
      if (!panel) return;
      if (!desk.matches) {
        panel.style.setProperty("--e", "1");
        return;
      }
      let last = "";
      stop = onScroll(() => {
        const vh = window.innerHeight;
        const e = String(smooth(clamp((vh - el.getBoundingClientRect().top) / (vh * 0.85))));
        if (e !== last) panel.style.setProperty("--e", (last = e));
      });
    };
    follow();
    desk.addEventListener("change", follow);

    return () => {
      arrive.disconnect();
      desk.removeEventListener("change", follow);
      stop();
    };
  }, []);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
