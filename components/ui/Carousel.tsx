"use client";

import { Children, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** A list that is swiped sideways on phones, with a bar to drag. From md up it is laid out by className alone. */
export function Carousel({ id, label, className, children }: { id: string; label: string; className?: string; children: ReactNode }) {
  const count = Children.count(children);
  const list = useRef<HTMLUListElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const grip = useRef<number | null>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [current, setCurrent] = useState(0);

  const { scrollXProgress } = useScroll({ container: list, axis: "x" });
  const x = useTransform(scrollXProgress, (progress) => `${progress * (count - 1) * 100}%`);
  useMotionValueEvent(scrollXProgress, "change", (progress) => setCurrent(Math.round(progress * (count - 1))));

  useEffect(() => () => clearTimeout(settle.current), []);

  const goTo = (index: number) => {
    const card = list.current?.children[index] as HTMLElement | undefined;
    if (!list.current || !card) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.current.scrollTo({ left: card.offsetLeft - (list.current.clientWidth - card.offsetWidth) / 2, behavior: still ? "instant" : "smooth" });
  };

  const drag = (event: PointerEvent<HTMLDivElement>) => {
    if (grip.current === null || !list.current || !thumb.current) return;
    const bar = event.currentTarget.getBoundingClientRect();
    const progress = (event.clientX - bar.left - grip.current) / (bar.width - thumb.current.offsetWidth);
    list.current.scrollLeft = progress * (list.current.scrollWidth - list.current.clientWidth);
  };

  const grab = (event: PointerEvent<HTMLDivElement>) => {
    if (!list.current || !thumb.current) return;
    const { left, right, width } = thumb.current.getBoundingClientRect();
    const onThumb = event.clientX >= left && event.clientX <= right;
    grip.current = onThumb ? event.clientX - left : width / 2;
    event.currentTarget.setPointerCapture(event.pointerId);
    // Snapping would fight the finger, so it is off until the bar is let go.
    clearTimeout(settle.current);
    list.current.style.scrollSnapType = "none";
    drag(event);
  };

  const release = () => {
    if (grip.current === null || !list.current) return;
    grip.current = null;
    // Read from the list itself: after a quick tap the motion value is still a frame behind.
    const { scrollLeft, scrollWidth, clientWidth } = list.current;
    goTo(Math.round((scrollLeft / (scrollWidth - clientWidth)) * (count - 1)));
    settle.current = setTimeout(() => list.current?.style.removeProperty("scroll-snap-type"), 600);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowRight: current + 1, ArrowLeft: current - 1, Home: 0, End: count - 1 }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    goTo(Math.min(count - 1, Math.max(0, target)));
  };

  return (
    <>
      <ul
        ref={list}
        id={id}
        className={cn(
          "max-md:relative max-md:-mt-8 max-md:flex max-md:snap-x max-md:snap-mandatory max-md:gap-4 max-md:overflow-x-auto max-md:overscroll-x-contain max-md:pt-8 max-md:[scrollbar-width:none] max-md:*:w-[80%] max-md:*:shrink-0 max-md:*:snap-center max-md:[&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {children}
      </ul>
      <div className="wrap mt-4 flex items-center gap-5 md:hidden">
        <div
          role="scrollbar"
          tabIndex={0}
          aria-label={label}
          aria-controls={id}
          aria-orientation="horizontal"
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={current + 1}
          aria-valuetext={`Card ${current + 1} of ${count}`}
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={onKeyDown}
          className="flex h-11 grow cursor-grab touch-none items-center rounded-lg select-none active:cursor-grabbing"
        >
          <div className="h-2 w-full overflow-clip rounded-full bg-navy/12">
            <motion.div ref={thumb} style={{ x, width: `${100 / count}%` }} className="h-full rounded-full bg-navy" />
          </div>
        </div>
        <p aria-hidden="true" className="text-sm font-medium tracking-tight tabular-nums">
          {current + 1} / {count}
        </p>
      </div>
    </>
  );
}
