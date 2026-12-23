"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type LoopScrollerProps = {
  children: ReactNode;
  /** Auto-scroll speed in pixels per second. */
  speed?: number;
  className?: string;
  listClassName?: string;
};

/**
 * A horizontal row that never runs out. The set of items is rendered three
 * times and the scroll position is quietly moved back by one set whenever it
 * drifts too far, so auto-scrolling, swiping, trackpad and dragging the
 * scrollbar all loop forever without reaching an empty end.
 */
export function LoopScroller({ children, speed = 60, className, listClassName }: LoopScrollerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const firstSet = el?.querySelector<HTMLElement>("[data-loop-set]");
    if (!el || !firstSet) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let setWidth = firstSet.offsetWidth;
    let pos = setWidth;
    let written = -1;
    let hovering = false;
    let touchedAt = -Infinity;
    let visible = true;
    let last = performance.now();
    let raf = 0;

    const write = () => {
      el.scrollLeft = pos;
      written = el.scrollLeft;
    };

    // Keep the position inside the middle copy, so there is always a full set
    // of cards on both sides.
    const wrap = () => {
      if (setWidth <= 0) return false;
      if (pos < setWidth * 0.5) {
        pos += setWidth;
        return true;
      }
      if (pos >= setWidth * 1.5) {
        pos -= setWidth;
        return true;
      }
      return false;
    };

    write();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      raf = requestAnimationFrame(tick);
      if (!visible) return;

      // The visitor moved it (swipe, wheel, scrollbar): follow them.
      if (Math.abs(el.scrollLeft - written) > 1) {
        pos = el.scrollLeft;
        written = el.scrollLeft;
        touchedAt = now; // let momentum scrolling finish before taking over again
      }

      const interacting = now - touchedAt < 1400;
      if (!reduceMotion && !hovering && !interacting) {
        pos += (speed * dt) / 1000;
        wrap();
        write();
      } else if (wrap()) {
        write();
      }
    };
    raf = requestAnimationFrame(tick);

    const markTouch = () => {
      touchedAt = performance.now();
    };
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse") hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    el.addEventListener("pointerdown", markTouch, { passive: true });
    el.addEventListener("touchstart", markTouch, { passive: true });
    el.addEventListener("touchmove", markTouch, { passive: true });
    el.addEventListener("wheel", markTouch, { passive: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);

    const resize = new ResizeObserver(() => {
      const next = firstSet.offsetWidth;
      if (next > 0 && next !== setWidth) {
        pos = (pos / setWidth) * next;
        setWidth = next;
        wrap();
        write();
      }
    });
    resize.observe(firstSet);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = performance.now();
    });
    io.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      el.removeEventListener("pointerdown", markTouch);
      el.removeEventListener("touchstart", markTouch);
      el.removeEventListener("touchmove", markTouch);
      el.removeEventListener("wheel", markTouch);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [speed]);

  return (
    <div ref={ref} className={cn("no-scrollbar overflow-x-auto overscroll-x-contain", className)}>
      <div className="flex w-max">
        <ul data-loop-set className={listClassName}>
          {children}
        </ul>
        <ul aria-hidden="true" inert className={listClassName}>
          {children}
        </ul>
        <ul aria-hidden="true" inert className={listClassName}>
          {children}
        </ul>
      </div>
    </div>
  );
}
