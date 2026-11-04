"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const DRAG_THRESHOLD = 5;

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/**
 * Behaviour for a horizontal scroll-snap rail: tracks which card is in view, and
 * moves by dots, arrow keys and mouse drag as well as by touch.
 *
 * It only acts while the rail actually overflows, because the same element lays
 * out as a plain list on desktop, where it should not be a tab stop or draggable.
 */
export function useSnapRail() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [scrollable, setScrollable] = useState(false);
  const frame = useRef(0);
  const drag = useRef<{ x: number; left: number; moved: boolean; id: number } | null>(null);

  const indexOfScroll = useCallback(() => {
    const el = ref.current;
    if (!el || el.children.length < 2) return 0;
    const kids = el.children as HTMLCollectionOf<HTMLElement>;
    // The last card can't reach the start edge, so the end of the rail is it.
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) return kids.length - 1;
    const step = kids[1].offsetLeft - kids[0].offsetLeft;
    return Math.max(0, Math.min(kids.length - 1, Math.round(el.scrollLeft / step)));
  }, []);

  const goTo = useCallback((i: number) => {
    const el = ref.current;
    if (!el) return;
    const kids = el.children as HTMLCollectionOf<HTMLElement>;
    const target = kids[Math.max(0, Math.min(kids.length - 1, i))];
    el.scrollTo({ left: target.offsetLeft - kids[0].offsetLeft, behavior: scrollBehavior() });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setIndex(indexOfScroll()));
  }, [indexOfScroll]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (!scrollable) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(indexOfScroll() + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(indexOfScroll() - 1);
      }
    },
    [goTo, indexOfScroll, scrollable],
  );

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType !== "mouse" || event.button !== 0 || !scrollable) return;
      const el = ref.current;
      if (el) drag.current = { x: event.clientX, left: el.scrollLeft, moved: false, id: event.pointerId };
    },
    [scrollable],
  );

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    const state = drag.current;
    if (!el || !state) return;
    const dx = event.clientX - state.x;
    if (!state.moved && Math.abs(dx) < DRAG_THRESHOLD) return;
    if (!state.moved) {
      state.moved = true;
      el.setPointerCapture(state.id);
      el.classList.add("rail-dragging");
    }
    el.scrollLeft = state.left - dx;
  }, []);

  const endDrag = useCallback(() => {
    const el = ref.current;
    const state = drag.current;
    drag.current = null;
    if (!el || !state?.moved) return;
    el.classList.remove("rail-dragging");
    goTo(indexOfScroll());
    // The release of a drag is also a click on whatever sits under the pointer.
    const swallow = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    el.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);
  }, [goTo, indexOfScroll]);

  return {
    index,
    goTo,
    scrollable,
    railProps: {
      ref,
      onScroll,
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      tabIndex: scrollable ? 0 : undefined,
    },
  };
}
