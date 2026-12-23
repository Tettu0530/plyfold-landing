import { useEffect, useRef, useState } from "preact/hooks";

const STEP = 100;

/**
 * A clock for the timed demos, in seconds. It runs only while the element is on screen and playing.
 * With Reduce motion it never starts on its own: the demo shows its end state until Play is pressed.
 * Without `autoplay` it waits at `initial` until something in the demo starts it.
 */
export function usePlayback(initial: number, end: number, onEnd?: () => void, autoplay = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const done = useRef(onEnd);
  done.current = onEnd;

  useEffect(() => {
    if (autoplay) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setT(end);
      else setPlaying(true);
    }
    const io = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => setT((now) => Math.min(end, now + STEP / 1000)), STEP);
    return () => window.clearInterval(id);
  }, [playing, visible, end]);

  useEffect(() => {
    if (playing && t >= end) done.current?.();
  }, [playing, t, end]);

  return { ref, t, setT, playing, setPlaying };
}
