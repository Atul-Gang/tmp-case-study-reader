import { useCallback, useEffect, useMemo, useState } from "react";
import type { TextAnchor } from "./anchor";
import type { CaseStudy, CompanyId, VariantId } from "./content";
import { docKey, getCaseStudy, getCompany, isVariantId } from "./content";
import builtIn from "./data/critique-sessions.json";
import session2 from "./data/critique-session-2-variants.json";
import sideCritique from "./data/critique-side-projects.json";
import wizCritique from "./data/critique-wizcommerce.json";
import { sectionText } from "./sectionText";

export type Severity = "critical" | "high" | "medium";

export interface CritiqueItem {
  id: string;
  caseStudySlug: string;
  variantId: VariantId;
  sectionHeading: string;
  quote: string;
  severity: Severity;
  category: string;
  title: string;
  critique: string;
  suggestedFix: string;
}

export interface CritiqueSession {
  sessionId: string;
  label: string;
  reviewer: string;
  createdAt: string;
  summary: string;
  items: CritiqueItem[];
  source: "built-in" | "imported";
}

/** A critique item placed in the rendered text of its case study. */
export interface PlacedCritique {
  uid: string;
  item: CritiqueItem;
  session: CritiqueSession;
  sectionIndex: number;
  sectionHeading: string;
  sectionMatched: boolean;
  anchor?: TextAnchor;
  quoteFound: boolean;
}

export const SEVERITY_ORDER: Severity[] = ["critical", "high", "medium"];
export const SEVERITY_LABEL: Record<Severity, string> = { critical: "Critical", high: "High", medium: "Medium" };

export const SESSION_2_ID = "session-2-multivariant";
export const SIDE_SESSION_ID = "side-projects-critique";
export const WIZ_SESSION_ID = "wizcommerce-critique";

const K_IMPORTED = "interact-review:v2:critique-sessions:imported";
const K_INCLUDE = "interact-review:v2:critique-include";
const K_VIEW = "interact-review:v2:critique-view";

const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

function asVariantId(v: unknown, fallback: VariantId = "v1"): VariantId {
  const s = str(v).trim();
  return isVariantId(s) ? s : fallback;
}

function normalizeSeverity(v: unknown): Severity {
  const s = str(v).toLowerCase().trim();
  return s === "critical" || s === "high" ? s : "medium";
}

function pick(r: Record<string, unknown>, ...keys: string[]): unknown {
  for (const k of keys) if (r[k] != null && r[k] !== "") return r[k];
  return undefined;
}

function normalizeSession(raw: unknown, source: CritiqueSession["source"], fallbackIndex: number): CritiqueSession | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const rawItems = Array.isArray(r.items) ? r.items : Array.isArray(r.critiques) ? r.critiques : null;
  if (!rawItems) return null;
  const sessionId = str(pick(r, "sessionId", "session_id")).trim() || `session-${String(fallbackIndex + 1).padStart(2, "0")}`;
  const items: CritiqueItem[] = rawItems
    .filter((it): it is Record<string, unknown> => !!it && typeof it === "object")
    .map((it, i) => ({
      id: str(it.id).trim() || `${sessionId}-item-${i + 1}`,
      caseStudySlug: str(pick(it, "caseStudySlug", "case_study_id")).trim().replace(/\.md$/, ""),
      variantId: asVariantId(pick(it, "variantId", "variant_id"), "v1"),
      sectionHeading: str(pick(it, "sectionHeading", "section_heading")).trim(),
      quote: str(it.quote),
      severity: normalizeSeverity(it.severity),
      category: str(it.category).trim(),
      title: str(it.title).trim(),
      critique: str(it.critique).trim(),
      suggestedFix: str(pick(it, "suggestedFix", "suggested_fix")).trim(),
    }));
  return {
    sessionId,
    label: str(pick(r, "label", "session_label")).trim() || sessionId,
    reviewer: str(r.reviewer).trim(),
    createdAt: str(pick(r, "createdAt", "created_at")).trim(),
    summary: str(r.summary).trim(),
    items,
    source,
  };
}

/** Accepts `{ sessions: [...] }`, a bare array of sessions, a single session object, or Session 2 `{ critiques, session_id }`. */
export function parseSessionsJson(input: unknown, source: CritiqueSession["source"]): CritiqueSession[] {
  let list: unknown[] = [];
  if (Array.isArray(input)) list = input;
  else if (input && typeof input === "object" && Array.isArray((input as { sessions?: unknown }).sessions)) {
    list = (input as { sessions: unknown[] }).sessions;
  } else if (input && typeof input === "object") list = [input];
  return list.map((s, i) => normalizeSession(s, source, i)).filter((s): s is CritiqueSession => s !== null);
}

const SESSION_1: CritiqueSession[] = parseSessionsJson(builtIn, "built-in").map((s) => ({
  ...s,
  items: s.items.map((it) => ({ ...it, variantId: "v1" as VariantId })),
}));

const SESSION_2: CritiqueSession = {
  sessionId: session2.session_id,
  label: session2.session_label,
  reviewer: session2.reviewer,
  createdAt: session2.created_at,
  summary: session2.portfolio_level_pick.summary,
  items: session2.critiques.map((it) => ({
    id: it.id,
    caseStudySlug: it.case_study_id,
    variantId: asVariantId(it.variant_id),
    sectionHeading: it.section_heading,
    quote: it.quote,
    severity: normalizeSeverity(it.severity),
    category: it.category,
    title: it.title,
    critique: it.critique,
    suggestedFix: it.suggested_fix,
  })),
  source: "built-in",
};

const SIDE_SESSION: CritiqueSession = {
  sessionId: SIDE_SESSION_ID,
  label: "Side Projects · Quote-verified critique (Opus 5.5)",
  reviewer: sideCritique.meta.reviewer_persona,
  createdAt: sideCritique.meta.reviewed_at,
  summary: sideCritique.portfolio_summary.executive_summary,
  items: sideCritique.projects.flatMap((project) =>
    project.variants.flatMap((variant) =>
      variant.inline_comments.map((comment, index) => ({
        id: `${project.slug}-${variant.variant_id}-${String(index + 1).padStart(2, "0")}`,
        caseStudySlug: project.slug,
        variantId: asVariantId(variant.variant_id, "v1-showcase-story"),
        sectionHeading: "",
        quote: comment.quote,
        severity: normalizeSeverity(comment.severity),
        category: comment.category,
        title: comment.category,
        critique: comment.comment,
        suggestedFix: comment.suggestion,
      })),
    ),
  ),
  source: "built-in",
};

const WIZ_SESSION: CritiqueSession = {
  sessionId: WIZ_SESSION_ID,
  label: "WizCommerce · Hiring-bar critique",
  reviewer: wizCritique.meta.reviewer_persona,
  createdAt: wizCritique.meta.reviewed_at,
  summary: wizCritique.portfolio_summary.executive_summary,
  items: wizCritique.projects.flatMap((project) =>
    project.variants.flatMap((variant) =>
      variant.inline_comments.map((comment, index) => ({
        id: `${project.slug}-${variant.variant_id}-${String(index + 1).padStart(2, "0")}`,
        caseStudySlug: project.slug,
        variantId: asVariantId(variant.variant_id, "v1"),
        sectionHeading: "",
        quote: comment.quote,
        severity: normalizeSeverity(comment.severity),
        category: comment.category,
        title: comment.category,
        critique: comment.comment,
        suggestedFix: comment.suggestion,
      })),
    ),
  ),
  source: "built-in",
};

const BUILT_IN: CritiqueSession[] = [...SESSION_1, SESSION_2];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable */
  }
}

const normHeading = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/^#+\s*/, "").replace(/\s+/g, " ").trim();

function findSection(cs: CaseStudy, heading: string): number {
  if (!heading) return -1;
  const exact = cs.sections.findIndex((s) => s.heading === heading);
  if (exact >= 0) return exact;
  const h = normHeading(heading);
  if (/^opening\b|^intro/.test(h)) return 0;
  return cs.sections.findIndex((s) => normHeading(s.heading) === h);
}

const FOLD: Record<string, string> = { "’": "'", "‘": "'", "“": '"', "”": '"', "–": "-", "—": "-", " ": " " };

/** Text normalized for loose quote matching, with a map back to original offsets. */
function foldWithMap(text: string): { folded: string; map: number[] } {
  let folded = "";
  const map: number[] = [];
  let prevSpace = false;
  for (let i = 0; i < text.length; i++) {
    let ch = FOLD[text[i]] ?? text[i];
    if (/\s/.test(ch)) {
      if (prevSpace) continue;
      ch = " ";
      prevSpace = true;
    } else prevSpace = false;
    folded += ch.toLowerCase();
    map.push(i);
  }
  return { folded, map };
}

function stripMarkdown(quote: string): string {
  return quote
    .replace(/^#{1,6}\s+/, "")
    .replace(/^>\s?/, "")
    .replace(/^[-*]\s+/, "")
    .replace(/^\d+\.\s+/, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactWithMap(text: string): { compact: string; map: number[] } {
  let compact = "";
  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    if (/\s/.test(text[i])) continue;
    compact += text[i].toLowerCase();
    map.push(i);
  }
  return { compact, map };
}

function findQuote(text: string, quote: string): [number, number] | null {
  const tablePlain = stripMarkdown(quote).replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  const candidates = [quote, stripMarkdown(quote), tablePlain];
  for (const raw of candidates) {
    const q = raw.trim().replace(/^["“]|["”]$/g, "").trim();
    if (!q) continue;
    const at = text.indexOf(q);
    if (at >= 0) return [at, at + q.length];
    const { folded, map } = foldWithMap(text);
    const fq = foldWithMap(q).folded.trim();
    const f = folded.indexOf(fq);
    if (f >= 0) return [map[f], map[f + fq.length - 1] + 1];
    const compactText = compactWithMap(text);
    const cq = compactWithMap(q).compact;
    const c = compactText.compact.indexOf(cq);
    if (c >= 0) return [compactText.map[c], compactText.map[c + cq.length - 1] + 1];
  }
  return null;
}

function placeItem(cs: CaseStudy, session: CritiqueSession, item: CritiqueItem): PlacedCritique {
  const uid = `${session.sessionId}::${item.id}`;
  let sectionIndex = findSection(cs, item.sectionHeading);
  const sectionMatched = sectionIndex >= 0;
  let pos: [number, number] | null = null;

  let headingHit = false;
  if (item.quote.trim()) {
    const needle = stripMarkdown(item.quote);
    const headingIndex = cs.sections.findIndex((s) => s.heading === item.quote.trim() || s.heading === needle || item.quote.includes(s.heading));
    if (headingIndex >= 0 && (item.quote.trim().startsWith("#") || needle === cs.sections[headingIndex].heading)) {
      sectionIndex = headingIndex;
      headingHit = true;
      pos = findQuote(sectionText(cs, sectionIndex), item.quote);
    }
    if (!headingHit && sectionMatched) pos = findQuote(sectionText(cs, sectionIndex), item.quote);
    if (!headingHit && !pos) {
      for (const s of cs.sections) {
        const p = findQuote(sectionText(cs, s.index), item.quote) ?? findQuote(s.heading, item.quote);
        if (p) {
          if (findQuote(s.heading, item.quote) && !findQuote(sectionText(cs, s.index), item.quote)) {
            headingHit = true;
            sectionIndex = s.index;
          } else {
            pos = p;
            sectionIndex = s.index;
          }
          break;
        }
      }
    }
  }
  if (sectionIndex < 0) sectionIndex = 0;

  let anchor: TextAnchor | undefined;
  if (pos) {
    const text = sectionText(cs, sectionIndex);
    anchor = {
      exact: text.slice(pos[0], pos[1]),
      prefix: text.slice(Math.max(0, pos[0] - 48), pos[0]),
      suffix: text.slice(pos[1], pos[1] + 48),
      start: pos[0],
      end: pos[1],
    };
  }
  const section = cs.sections[sectionIndex];
  return {
    uid,
    item,
    session,
    sectionIndex,
    sectionHeading: sectionMatched || pos ? section.heading : item.sectionHeading || section.heading,
    sectionMatched: sectionMatched || !!pos,
    anchor,
    quoteFound: !item.quote.trim() || !!pos || headingHit,
  };
}

export function critiqueSortKey(p: PlacedCritique): number {
  return p.anchor ? p.anchor.start + 0.25 : -0.75;
}

export function useCritiques(companyId: CompanyId) {
  const [imported, setImported] = useState<CritiqueSession[]>(() =>
    parseSessionsJson(readJson<unknown>(K_IMPORTED, { sessions: [] }), "imported"),
  );
  const [include, setInclude] = useState<Record<string, true>>(() => readJson(K_INCLUDE, {}));
  const [view, setView] = useState<{ on: boolean; session: string }>(() =>
    readJson(K_VIEW, { on: true, session: SESSION_2_ID }),
  );

  useEffect(() => writeJson(K_INCLUDE, include), [include]);
  useEffect(() => writeJson(K_VIEW, view), [view]);

  const sessions = useMemo(() => {
    const builtIns =
      companyId === "interact-ai" ? BUILT_IN : companyId === "side-projects" ? [SIDE_SESSION] : companyId === "wizcommerce" ? [WIZ_SESSION] : [];
    const builtInIds = new Set(builtIns.map((s) => s.sessionId));
    return [
      ...builtIns,
      ...imported.map((s) => (builtInIds.has(s.sessionId) ? { ...s, sessionId: `${s.sessionId}-imported` } : s)),
    ];
  }, [imported, companyId]);

  const activeSessionId =
    view.session !== "all" && sessions.some((s) => s.sessionId === view.session)
      ? view.session
      : sessions.length === 1
        ? sessions[0].sessionId
        : sessions.some((s) => s.sessionId === SESSION_2_ID)
          ? SESSION_2_ID
          : sessions.some((s) => s.sessionId === SIDE_SESSION_ID)
            ? SIDE_SESSION_ID
            : sessions.some((s) => s.sessionId === WIZ_SESSION_ID)
              ? WIZ_SESSION_ID
              : sessions.length
              ? "all"
              : "all";

  const visibleSessions = activeSessionId === "all" ? sessions : sessions.filter((s) => s.sessionId === activeSessionId);

  /** Every placed critique, keyed by company:slug:variant. */
  const placedByKey = useMemo(() => {
    const out: Record<string, PlacedCritique[]> = {};
    const company = getCompany(companyId);
    if (!company.ready) return out;
    for (const meta of company.cases) {
      for (const variant of company.variants) {
        out[docKey(companyId, meta.slug, variant.id)] = [];
      }
    }
    for (const session of sessions) {
      for (const item of session.items) {
        const cs = getCaseStudy(companyId, item.caseStudySlug, item.variantId);
        if (!cs) continue;
        const key = docKey(companyId, item.caseStudySlug, item.variantId);
        (out[key] ??= []).push(placeItem(cs, session, item));
      }
    }
    for (const key of Object.keys(out)) {
      out[key].sort((a, b) => a.sectionIndex - b.sectionIndex || critiqueSortKey(a) - critiqueSortKey(b));
    }
    return out;
  }, [sessions, companyId]);

  const visibleIds = new Set(visibleSessions.map((s) => s.sessionId));
  const visibleFor = (slug: string, variantId: VariantId) =>
    view.on ? (placedByKey[docKey(companyId, slug, variantId)] ?? []).filter((p) => visibleIds.has(p.session.sessionId)) : [];

  const unmatchedCount = sessions.reduce(
    (n, s) =>
      n +
      s.items.filter((it) => getCompany(companyId).ready && !getCaseStudy(companyId, it.caseStudySlug, it.variantId)).length,
    0,
  );

  const importJson = useCallback((text: string): { added: CritiqueSession[]; error?: string } => {
    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      return { added: [], error: "That file isn’t valid JSON." };
    }
    const added = parseSessionsJson(parsed, "imported");
    if (!added.length) return { added, error: "No critique sessions found. Expected a session object or { \"sessions\": [...] }." };
    setImported((prev) => {
      const ids = new Set(added.map((s) => s.sessionId));
      const next = [...prev.filter((s) => !ids.has(s.sessionId)), ...added];
      writeJson(K_IMPORTED, { sessions: next });
      return next;
    });
    setView((v) => ({ on: true, session: added.length === 1 ? added[0].sessionId : v.session }));
    return { added };
  }, []);

  const removeImported = useCallback((sessionId: string) => {
    setImported((prev) => {
      const next = prev.filter((s) => s.sessionId !== sessionId && `${s.sessionId}-imported` !== sessionId);
      writeJson(K_IMPORTED, { sessions: next });
      return next;
    });
    setView((v) =>
      v.session === sessionId
        ? { ...v, session: companyId === "side-projects" ? SIDE_SESSION_ID : companyId === "wizcommerce" ? WIZ_SESSION_ID : SESSION_2_ID }
        : v,
    );
  }, [companyId]);

  const toggleInclude = useCallback((uid: string, value: boolean) => {
    setInclude((prev) => {
      const next = { ...prev };
      if (value) next[uid] = true;
      else delete next[uid];
      return next;
    });
  }, []);

  const setIncludeMany = useCallback((uids: string[], value: boolean) => {
    setInclude((prev) => {
      const next = { ...prev };
      for (const uid of uids) {
        if (value) next[uid] = true;
        else delete next[uid];
      }
      return next;
    });
  }, []);

  const includedFor = (slug: string, variantId: VariantId) =>
    (placedByKey[docKey(companyId, slug, variantId)] ?? []).filter((p) => include[p.uid]);

  return {
    sessions,
    activeSessionId,
    activeSession: sessions.find((s) => s.sessionId === activeSessionId) ?? null,
    on: view.on,
    setOn: (on: boolean) => setView((v) => ({ ...v, on })),
    setSession: (session: string) => setView((v) => ({ ...v, session })),
    placedByKey,
    visibleFor,
    include,
    toggleInclude,
    setIncludeMany,
    includedFor,
    importJson,
    removeImported,
    unmatchedCount,
  };
}

export type CritiquesApi = ReturnType<typeof useCritiques>;
