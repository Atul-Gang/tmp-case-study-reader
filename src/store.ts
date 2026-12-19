import { useCallback, useEffect, useState } from "react";
import type { TextAnchor } from "./anchor";
import type { CompanyId, VariantId } from "./content";
import { CASE_STUDY_META, docKey, getCompany } from "./content";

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

export type CommentsByKey = Record<string, ReviewComment[]>;

const KEY_PREFIX = "interact-review:v2:comments:";
const LEGACY_PREFIX = "interact-review:v1:comments:";

export const storageKey = (companyId: CompanyId, slug: string, variantId: VariantId) =>
  `${KEY_PREFIX}${companyId}:${slug}:${variantId}`;

function migrateLegacy() {
  try {
    for (const meta of CASE_STUDY_META) {
      const legacy = localStorage.getItem(`${LEGACY_PREFIX}${meta.slug}`);
      const nextKey = storageKey("interact-ai", meta.slug, "v1");
      if (legacy && !localStorage.getItem(nextKey)) localStorage.setItem(nextKey, legacy);
    }
  } catch {
    /* storage unavailable */
  }
}

function readKey(companyId: CompanyId, slug: string, variantId: VariantId): ReviewComment[] {
  try {
    const raw = localStorage.getItem(storageKey(companyId, slug, variantId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((c) => c && typeof c.id === "string") : [];
  } catch {
    return [];
  }
}

function readAll(companyId: CompanyId): CommentsByKey {
  const out: CommentsByKey = {};
  const company = getCompany(companyId);
  for (const meta of company.cases) {
    for (const variant of company.variants) {
      out[docKey(companyId, meta.slug, variant.id)] = readKey(companyId, meta.slug, variant.id);
    }
  }
  return out;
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

export function useComments(companyId: CompanyId) {
  const [byKey, setByKey] = useState<CommentsByKey>(() => {
    migrateLegacy();
    return readAll(companyId);
  });

  useEffect(() => {
    migrateLegacy();
    setByKey(readAll(companyId));
  }, [companyId]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key?.startsWith(KEY_PREFIX) || e.key?.startsWith(LEGACY_PREFIX)) setByKey(readAll(companyId));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [companyId]);

  const update = useCallback(
    (slug: string, variantId: VariantId, fn: (list: ReviewComment[]) => ReviewComment[]) => {
      const key = docKey(companyId, slug, variantId);
      setByKey((prev) => {
        const next = sortReadingOrder(fn(prev[key] ?? []));
        try {
          if (next.length) localStorage.setItem(storageKey(companyId, slug, variantId), JSON.stringify(next));
          else localStorage.removeItem(storageKey(companyId, slug, variantId));
        } catch {
          /* storage full or unavailable: keep in memory */
        }
        return { ...prev, [key]: next };
      });
    },
    [companyId],
  );

  const add = useCallback(
    (draft: Draft, body: string, variantId: VariantId): ReviewComment => {
      const now = new Date().toISOString();
      const comment: ReviewComment = { ...draft, id: newId(), body, createdAt: now, updatedAt: now };
      update(draft.caseSlug, variantId, (list) => [...list, comment]);
      return comment;
    },
    [update],
  );

  const edit = useCallback(
    (slug: string, variantId: VariantId, id: string, body: string) =>
      update(slug, variantId, (list) => list.map((c) => (c.id === id ? { ...c, body, updatedAt: new Date().toISOString() } : c))),
    [update],
  );

  const remove = useCallback(
    (slug: string, variantId: VariantId, id: string) => update(slug, variantId, (list) => list.filter((c) => c.id !== id)),
    [update],
  );

  const clear = useCallback((slug: string, variantId: VariantId) => update(slug, variantId, () => []), [update]);

  const commentsFor = (slug: string, variantId: VariantId) => byKey[docKey(companyId, slug, variantId)] ?? [];

  return { byKey, commentsFor, add, edit, remove, clear };
}
