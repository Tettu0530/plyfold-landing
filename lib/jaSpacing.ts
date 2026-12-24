// Japanese copy is written with a space between Latin text or numbers and Japanese, and browsers break
// lines at those spaces. These would leave a particle or a counter at the start of a line
// ("Plyfold / は", "4 / 件"), or split a name in two. They become no-break spaces here, so the copy
// itself stays plain.

const NBSP = "\u00a0";
const particle = /(?<=[A-Za-z0-9)}`%\\⌘⇧⇥@]) (?=(?:は|が|を|に|で|と|の|も|へ|や|から|まで|より|だけ|版))/g;
const counter = /(?<=\d) (?=[^\x00-\x7f])/g;
const names = ["Claude Code", "Gemini CLI", "ACP Registry", "Secret Service", "JSON Pointer", "git worktree", "Open Artifact"];

function glue(text: string): string {
  let out = text.replace(particle, NBSP).replace(counter, NBSP);
  for (const name of names) out = out.replaceAll(name, name.replaceAll(" ", NBSP));
  return out;
}

/** Every string in a copy object, with those spaces replaced. */
export function jaSpacing<T>(copy: T): T {
  if (typeof copy === "string") return glue(copy) as T;
  if (Array.isArray(copy)) return copy.map(jaSpacing) as T;
  if (copy && typeof copy === "object") return Object.fromEntries(Object.entries(copy).map(([k, v]) => [k, jaSpacing(v)])) as T;
  return copy;
}
