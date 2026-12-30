import { useEffect } from "preact/hooks";

/**
 * The docs page's helpers over its server-made HTML: a copy button on each code block, the current
 * heading marked in "On this page", and the current page scrolled into view in the menu.
 */
export default function DocTools({ copy, copied }: { copy: string; copied: string }) {
  useEffect(() => {
    const made: HTMLElement[] = [];
    const timers = new Set<number>();
    for (const pre of document.querySelectorAll<HTMLElement>(".doc pre")) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "copy";
      button.textContent = copy;
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText((pre.querySelector("code")?.textContent ?? "").trimEnd());
          button.textContent = copied;
          timers.add(window.setTimeout(() => (button.textContent = copy), 1500));
        } catch {
          // Clipboard refused: the code stays selectable
        }
      });
      const box = document.createElement("div");
      box.className = "code";
      pre.replaceWith(box);
      box.append(pre, button);
      made.push(button);
    }

    const nav = document.querySelector<HTMLElement>("[data-doc-nav]");
    const here = nav?.querySelector<HTMLElement>("[aria-current=page]");
    if (nav && here) {
      const y = here.getBoundingClientRect().top - nav.getBoundingClientRect().top;
      if (y > nav.clientHeight - 80) nav.scrollTop = y - nav.clientHeight / 2;
    }

    const toc = [...document.querySelectorAll<HTMLAnchorElement>("[data-doc-toc] a")];
    const heads = toc.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    let frame = 0;
    const mark = () => {
      frame = 0;
      let at = 0;
      heads.forEach((h, i) => h && h.getBoundingClientRect().top < 120 && (at = i));
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (end && window.scrollY > 0) at = heads.length - 1;
      toc.forEach((a, i) => (i === at ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    };
    const onScroll = () => (frame ||= requestAnimationFrame(mark));
    if (toc.length) {
      mark();
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      made.forEach((b) => b.remove());
    };
  }, []);
  return null;
}
