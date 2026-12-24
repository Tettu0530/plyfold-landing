// The diffs shown in the two toys: four ways to clear a cache by tag, as four agents might write it.
// Excerpts of example runs; the first character of a line is its diff mark. Keep lines short, since
// a lane is about 35 characters wide.

const cut = (code: string) => code.replace(/^\n|\n$/g, "").split("\n");

/** An index from tag to keys */
const claude = cut(`
+const tags = new Map<string, Set<string>>();

-export function set(key: string, e: Entry) {
+export function set(
+  key: string, e: Entry, tag: string,
+) {
   store.set(key, e);
+  if (!tags.has(tag)) {
+    tags.set(tag, new Set());
+  }
+  tags.get(tag)!.add(key);
 }

+export function invalidate(tag: string) {
+  for (const key of tags.get(tag) ?? []) {
+    store.delete(key);
+  }
+  tags.delete(tag);
+}`);

/** A version per tag, checked on read */
const codex = cut(`
+const versions = new Map<string, number>();
+const versionOf = (tag: string) =>
+  versions.get(tag) ?? 0;

 export function get(key: string) {
   const e = store.get(key);
-  if (!e || expired(e)) return;
+  if (!e || expired(e) || stale(e)) return;
   return e.value;
 }

+const stale = (e: Entry) =>
+  e.version !== versionOf(e.tag);

+export function invalidate(tag: string) {
+  versions.set(tag, versionOf(tag) + 1);
+}`);

/** The tag kept on each entry, found by a scan */
const opencode = cut(`
 interface Entry {
   value: Forecast;
   expires: number;
+  tag: string;
 }

-store.set(id, { value, expires });
+store.set(id, {
+  value,
+  expires,
+  tag: \`city:\${city}\`,
+});

+export function invalidate(tag: string) {
+  for (const [key, e] of store) {
+    if (e.tag === tag) store.delete(key);
+  }
+}`);

/** A store per tag */
const antigravity = cut(`
-const store = new Map<string, Entry>();
+type Store = Map<string, Entry>;
+const stores = new Map<string, Store>();

+function storeFor(tag: string) {
+  let store = stores.get(tag);
+  if (!store) {
+    store = new Map();
+    stores.set(tag, store);
+  }
+  return store;
+}

+export function invalidate(tag: string) {
+  stores.delete(tag);
+}`);

export const raceCode = { claude, codex, opencode, antigravity };

export const pieceCode = {
  claudeCache: cut(`
+for (const key of tags.get(tag) ?? []) {
+  store.delete(key);
+}
+tags.delete(tag);`),
  claudeTest: cut(`
+test("keeps other cities", () => {
+  invalidate("city:oslo");
+  expect(get("lima")).toBe(lima);
+});`),
  codexCache: cut(`
-if (!e || expired(e)) return;
+if (!e || expired(e) || stale(e)) return;
 return e.value;`),
  /** What Codex looks at when asked about expiry */
  evict: cut(`
 function evict(key: string) {
   store.delete(key);
 }`),
  codexDocs: cut(`
+## Clear one city
+Call \`invalidate("city:oslo")\`.
+Other cities stay cached.`),
};
