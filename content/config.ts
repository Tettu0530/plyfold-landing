// The docs (/docs) are Markdown files in content/docs/<locale>/. Their order and groups are in
// lib/docs.ts; the frontmatter holds what the page and the search results show.
import { defineCollection } from "@nowaki-dev/runtime/content";

export interface DocData {
  title: string;
  /** One or two sentences under the title, also the meta description. */
  description: string;
}

type Issue = { message: string; path?: string[] };

const docSchema = {
  "~standard": {
    version: 1 as const,
    vendor: "plyfold",
    types: undefined as unknown as { input: unknown; output: DocData },
    validate(value: unknown): { value: DocData } | { issues: Issue[] } {
      const data = (value ?? {}) as Record<string, unknown>;
      const issues: Issue[] = [];
      for (const key of ["title", "description"]) {
        if (typeof data[key] !== "string" || !data[key]) issues.push({ message: `${key} is required`, path: [key] });
      }
      return issues.length ? { issues } : { value: { title: data.title as string, description: data.description as string } };
    },
  },
};

export const docs = defineCollection({ schema: docSchema });
