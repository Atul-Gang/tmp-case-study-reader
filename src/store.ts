import { useCallback, useEffect, useState } from "react";
import type { TextAnchor } from "./anchor";
import { CASE_STUDIES } from "./content";

export type CommentKind = "inline" | "section";

export interface ReviewComment {
  id: string;
  caseSlug: string;
  kind: CommentKind;
  sectionSlug: string;
  sectionIndex: number;
  sectionHeading: string;
  anchor?: TextAnchor;
  quote?: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export type Draft = Omit<ReviewComment, "id" | "body" | "createdAt" | "updatedAt">;

export type CommentsBySlug = Record<string, ReviewComment[]>;

const KEY_PREFIX = "interact-review:v1:comments:";
export const storageKey = (slug: string) => `${KEY_PREFIX}${slug}`;

function readSlug(slug: string): ReviewComment[] {
  try {
    const raw = localStorage.getItem(storageKey(slug));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((c) => c && typeof c.id === "string") : [];
  } catch {
    return [];
  }
}

function readAll(): CommentsBySlug {
  return Object.fromEntries(CASE_STUDIES.map((cs) => [cs.slug, readSlug(cs.slug)]));
}

export const newId = () =>
  (crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`).slice(0, 12);

/** Reading order: section, then position in the section; section comments lead their section. */
export function sortReadingOrder(list: ReviewComment[]): ReviewComment[] {
  return [...list].sort((a, b) => {
    if (a.sectionIndex !== b.sectionIndex) return a.sectionIndex - b.sectionIndex;
    const pa = a.kind === "section" ? -1 : a.anchor?.start ?? 0;
    const pb = b.kind === "section" ? -1 : b.anchor?.start ?? 0;
    if (pa !== pb) return pa - pb;
    return a.createdAt.localeCompare(b.createdAt);
  });
}

export function useComments() {
  const [bySlug, setBySlug] = useState<CommentsBySlug>(readAll);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith(KEY_PREFIX)) setBySlug(readAll());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((slug: string, fn: (list: ReviewComment[]) => ReviewComment[]) => {
    setBySlug((prev) => {
      const next = sortReadingOrder(fn(prev[slug] ?? []));
      try {
        if (next.length) localStorage.setItem(storageKey(slug), JSON.stringify(next));
        else localStorage.removeItem(storageKey(slug));
      } catch {
        /* storage full or unavailable: keep in memory */
      }
      return { ...prev, [slug]: next };
    });
  }, []);

  const add = useCallback(
    (draft: Draft, body: string): ReviewComment => {
      const now = new Date().toISOString();
      const comment: ReviewComment = { ...draft, id: newId(), body, createdAt: now, updatedAt: now };
      update(draft.caseSlug, (list) => [...list, comment]);
      return comment;
    },
    [update],
  );

  const edit = useCallback(
    (slug: string, id: string, body: string) =>
      update(slug, (list) => list.map((c) => (c.id === id ? { ...c, body, updatedAt: new Date().toISOString() } : c))),
    [update],
  );

  const remove = useCallback((slug: string, id: string) => update(slug, (list) => list.filter((c) => c.id !== id)), [update]);

  const clear = useCallback((slug: string) => update(slug, () => []), [update]);

  return { bySlug, add, edit, remove, clear };
}
