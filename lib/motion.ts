import { useLayoutEffect, useRef } from "preact/hooks";

/** Overshoots a little, then settles. */
export const SPRING = "cubic-bezier(0.3, 1.45, 0.5, 1)";

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const inside = (el: Element | null, x: number, y: number) => {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
};

export interface DragOptions {
  target: () => Element | null;
  /** Dropped on the target, or thrown at it. Gets where the piece was let go. */
  onDrop: (from: DOMRect) => void;
  onOver?: (over: boolean) => void;
  /** Also drag with a finger. The element needs `touch-none` then, so leave it off for wide pieces: they'd block scrolling. */
  touch?: boolean;
}

/** Lets a button be dragged. A press that doesn't move stays a click, so the button's onClick covers
 * taps, the keyboard and assistive technology. */
export function startDrag(e: PointerEvent, { target, onDrop, onOver, touch }: DragOptions) {
  if (e.button !== 0 || (e.pointerType === "touch" && !touch)) return;
  const el = e.currentTarget as HTMLElement;
  const id = e.pointerId;
  const start = { x: e.clientX, y: e.clientY };
  let last = { x: e.clientX, y: e.clientY, at: e.timeStamp };
  let speed = { x: 0, y: 0 };
  let moved = false;

  const move = (ev: PointerEvent) => {
    if (ev.pointerId !== id) return;
    const dx = ev.clientX - start.x;
    const dy = ev.clientY - start.y;
    if (!moved) {
      if (Math.hypot(dx, dy) < 5) return;
      moved = true;
      el.setPointerCapture(id);
      el.style.transition = "none";
      el.style.zIndex = "50";
      el.style.cursor = "grabbing";
    }
    const dt = Math.max(1, ev.timeStamp - last.at);
    speed = { x: speed.x * 0.6 + ((ev.clientX - last.x) / dt) * 0.4, y: speed.y * 0.6 + ((ev.clientY - last.y) / dt) * 0.4 };
    last = { x: ev.clientX, y: ev.clientY, at: ev.timeStamp };
    const tilt = Math.max(-14, Math.min(14, speed.x * 12));
    el.style.transform = `translate(${dx}px, ${dy}px) rotate(${tilt}deg) scale(1.06)`;
    onOver?.(inside(target(), ev.clientX, ev.clientY));
  };

  const end = (ev: PointerEvent) => {
    if (ev.pointerId !== id) return;
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", end);
    window.removeEventListener("pointercancel", end);
    if (!moved) return;
    onOver?.(false);
    // The browser sends a click after the drag; it isn't one.
    const swallow = (c: Event) => {
      c.preventDefault();
      c.stopPropagation();
    };
    el.addEventListener("click", swallow, { capture: true, once: true });
    window.setTimeout(() => el.removeEventListener("click", swallow, { capture: true }), 0);

    // Where a throw would land shortly after letting go; a pause before letting go is no throw.
    const reach = ev.timeStamp - last.at > 80 ? 0 : 180;
    const hit = ev.type === "pointerup" && [0, 0.5, 1].some((k) => inside(target(), ev.clientX + speed.x * reach * k, ev.clientY + speed.y * reach * k));
    const from = el.getBoundingClientRect();
    el.style.cursor = "";
    el.style.transition = hit ? "none" : `transform 450ms ${SPRING}`;
    el.style.transform = "";
    window.setTimeout(() => {
      el.style.transition = "";
      el.style.zIndex = "";
    }, hit ? 50 : 450);
    if (hit) onDrop(from);
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
}

/** Where an element is laid out on the page, leaving transforms out. */
function placeOf(el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let at: HTMLElement | null = el; at; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft + (at === el ? 0 : at.clientLeft);
    y += at.offsetTop + (at === el ? 0 : at.clientTop);
  }
  return { x, y };
}

/** Turns a rectangle on the screen into a center and a width inside `root`, which may be scaled and tilted. */
function insideOf(root: HTMLElement) {
  let matrix = new DOMMatrix();
  for (let at: HTMLElement | null = root; at; at = at.parentElement) {
    const own = getComputedStyle(at).transform;
    if (own !== "none") matrix = new DOMMatrix(own).multiply(matrix);
  }
  const { a, b, c, d } = matrix;
  const back = new DOMMatrix([a, b, c, d, 0, 0]).inverse();
  const box = root.getBoundingClientRect(); // its center is the element's, however it's turned
  return (r: DOMRect) => {
    const p = back.transformPoint({ x: r.left + r.width / 2 - box.left - box.width / 2, y: r.top + r.height / 2 - box.top - box.height / 2 });
    return { x: p.x + root.offsetWidth / 2, y: p.y + root.offsetHeight / 2, w: r.width / Math.hypot(a, b) };
  };
}

/** Moves the `[data-flip]` elements inside `ref` from where they were to where they are, each time `key`
 * changes. One that is new comes from its rectangle on the screen in `origins`, if it has one there. */
export function useFlip(ref: { current: HTMLElement | null }, key: string) {
  const last = useRef<Map<string, { x: number; y: number; w: number }> | null>(null);
  const origins = useRef(new Map<string, DOMRect>());

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const base = placeOf(root);
    const convert = insideOf(root);
    const now = new Map<string, { x: number; y: number; w: number }>();
    const still = !last.current || reduced();
    for (const el of root.querySelectorAll<HTMLElement>("[data-flip]")) {
      const id = el.dataset.flip!;
      for (const a of el.getAnimations()) if (a.id === "flip") a.cancel();
      const place = placeOf(el);
      const at = { x: place.x - base.x + el.offsetWidth / 2, y: place.y - base.y + el.offsetHeight / 2, w: el.offsetWidth };
      now.set(id, at);
      if (still) continue;
      const origin = origins.current.get(id);
      const from = origin ? convert(origin) : last.current!.get(id);
      const frames = from
        ? [{ transform: `translate(${from.x - at.x}px, ${from.y - at.y}px) scale(${origin ? Math.min(1, from.w / at.w) : 1})` }, { transform: "none" }]
        : [{ opacity: 0, transform: "scale(0.92)" }, { opacity: 1, transform: "none" }];
      el.animate(frames, { id: "flip", duration: 520, easing: SPRING });
    }
    origins.current.clear();
    last.current = now;
  }, [key]);

  return origins;
}
