import { useCallback, useEffect, useMemo, useState } from "react";
import type { TextAnchor } from "./anchor";
import type { CaseStudy } from "./content";
import { CASE_STUDIES } from "./content";
import builtIn from "./data/critique-sessions.json";
import { sectionText } from "./sectionText";

export type Severity = "critical" | "high" | "medium";

export interface CritiqueItem {
  id: string;
  caseStudySlug: string;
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

const K_IMPORTED = "interact-review:v1:critique-sessions:imported";
const K_INCLUDE = "interact-review:v1:critique-include";
const K_VIEW = "interact-review:v1:critique-view";

const str = (v: unknown) => (typeof v === "string" ? v : v == null ? "" : String(v));

function normalizeSeverity(v: unknown): Severity {
  const s = str(v).toLowerCase().trim();
  return s === "critical" || s === "high" ? s : "medium";
}

function normalizeSession(raw: unknown, source: CritiqueSession["source"], fallbackIndex: number): CritiqueSession | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!Array.isArray(r.items)) return null;
  const sessionId = str(r.sessionId).trim() || `session-${String(fallbackIndex + 1).padStart(2, "0")}`;
  const items: CritiqueItem[] = r.items
    .filter((it): it is Record<string, unknown> => !!it && typeof it === "object")
    .map((it, i) => ({
      id: str(it.id).trim() || `${sessionId}-item-${i + 1}`,
      caseStudySlug: str(it.caseStudySlug).trim().replace(/\.md$/, ""),
      sectionHeading: str(it.sectionHeading).trim(),
      quote: str(it.quote),
      severity: normalizeSeverity(it.severity),
      category: str(it.category).trim(),
      title: str(it.title).trim(),
      critique: str(it.critique).trim(),
      suggestedFix: str(it.suggestedFix).trim(),
    }));
  return {
    sessionId,
    label: str(r.label).trim() || sessionId,
    reviewer: str(r.reviewer).trim(),
    createdAt: str(r.createdAt).trim(),
    summary: str(r.summary).trim(),
    items,
    source,
  };
}

/** Accepts `{ sessions: [...] }`, a bare array of sessions, or a single session object. */
export function parseSessionsJson(input: unknown, source: CritiqueSession["source"]): CritiqueSession[] {
  let list: unknown[] = [];
  if (Array.isArray(input)) list = input;
  else if (input && typeof input === "object" && Array.isArray((input as { sessions?: unknown }).sessions)) {
    list = (input as { sessions: unknown[] }).sessions;
  } else if (input && typeof input === "object") list = [input];
  return list.map((s, i) => normalizeSession(s, source, i)).filter((s): s is CritiqueSession => s !== null);
}

const BUILT_IN: CritiqueSession[] = parseSessionsJson(builtIn, "built-in");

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

function findQuote(text: string, quote: string): [number, number] | null {
  const q = quote.trim().replace(/^["“]|["”]$/g, "").trim();
  if (!q) return null;
  const at = text.indexOf(q);
  if (at >= 0) return [at, at + q.length];
  const { folded, map } = foldWithMap(text);
  const fq = foldWithMap(q).folded.trim();
  const f = folded.indexOf(fq);
  if (f < 0) return null;
  return [map[f], map[f + fq.length - 1] + 1];
}

function placeItem(cs: CaseStudy, session: CritiqueSession, item: CritiqueItem): PlacedCritique {
  const uid = `${session.sessionId}::${item.id}`;
  let sectionIndex = findSection(cs, item.sectionHeading);
  const sectionMatched = sectionIndex >= 0;
  let pos: [number, number] | null = null;

  if (item.quote.trim()) {
    if (sectionMatched) pos = findQuote(sectionText(cs, sectionIndex), item.quote);
    if (!pos) {
      for (const s of cs.sections) {
        const p = findQuote(sectionText(cs, s.index), item.quote);
        if (p) {
          pos = p;
          sectionIndex = s.index;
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
    quoteFound: !item.quote.trim() || !!pos,
  };
}

export function critiqueSortKey(p: PlacedCritique): number {
  return p.anchor ? p.anchor.start + 0.25 : -0.75;
}

export function useCritiques() {
  const [imported, setImported] = useState<CritiqueSession[]>(() =>
    parseSessionsJson(readJson<unknown>(K_IMPORTED, { sessions: [] }), "imported"),
  );
  const [include, setInclude] = useState<Record<string, true>>(() => readJson(K_INCLUDE, {}));
  const [view, setView] = useState<{ on: boolean; session: string }>(() =>
    readJson(K_VIEW, { on: false, session: "all" }),
  );

  useEffect(() => writeJson(K_INCLUDE, include), [include]);
  useEffect(() => writeJson(K_VIEW, view), [view]);

  const sessions = useMemo(() => {
    const builtInIds = new Set(BUILT_IN.map((s) => s.sessionId));
    return [
      ...BUILT_IN,
      ...imported.map((s) => (builtInIds.has(s.sessionId) ? { ...s, sessionId: `${s.sessionId}-imported` } : s)),
    ];
  }, [imported]);

  const activeSessionId =
    view.session !== "all" && sessions.some((s) => s.sessionId === view.session)
      ? view.session
      : sessions.length === 1
        ? sessions[0].sessionId
        : "all";

  const visibleSessions = activeSessionId === "all" ? sessions : sessions.filter((s) => s.sessionId === activeSessionId);

  /** Every placed critique, keyed by case study slug (all sessions; used for export). */
  const placedBySlug = useMemo(() => {
    const out: Record<string, PlacedCritique[]> = Object.fromEntries(CASE_STUDIES.map((cs) => [cs.slug, []]));
    for (const session of sessions) {
      for (const item of session.items) {
        const cs = CASE_STUDIES.find((c) => c.slug === item.caseStudySlug);
        if (cs) out[cs.slug].push(placeItem(cs, session, item));
      }
    }
    for (const slug of Object.keys(out)) {
      out[slug].sort((a, b) => a.sectionIndex - b.sectionIndex || critiqueSortKey(a) - critiqueSortKey(b));
    }
    return out;
  }, [sessions]);

  const visibleIds = new Set(visibleSessions.map((s) => s.sessionId));
  const visibleBySlug = (slug: string) =>
    view.on ? (placedBySlug[slug] ?? []).filter((p) => visibleIds.has(p.session.sessionId)) : [];

  const unmatchedCount = sessions.reduce(
    (n, s) => n + s.items.filter((it) => !CASE_STUDIES.some((c) => c.slug === it.caseStudySlug)).length,
    0,
  );

  const importJson = useCallback(
    (text: string): { added: CritiqueSession[]; error?: string } => {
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
    },
    [],
  );

  const removeImported = useCallback((sessionId: string) => {
    setImported((prev) => {
      const next = prev.filter((s) => s.sessionId !== sessionId && `${s.sessionId}-imported` !== sessionId);
      writeJson(K_IMPORTED, { sessions: next });
      return next;
    });
    setView((v) => (v.session === sessionId ? { ...v, session: "all" } : v));
  }, []);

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

  const includedBySlug = (slug: string) => (placedBySlug[slug] ?? []).filter((p) => include[p.uid]);

  return {
    sessions,
    activeSessionId,
    activeSession: sessions.find((s) => s.sessionId === activeSessionId) ?? null,
    on: view.on,
    setOn: (on: boolean) => setView((v) => ({ ...v, on })),
    setSession: (session: string) => setView((v) => ({ ...v, session })),
    placedBySlug,
    visibleBySlug,
    include,
    toggleInclude,
    setIncludeMany,
    includedBySlug,
    importJson,
    removeImported,
    unmatchedCount,
  };
}

export type CritiquesApi = ReturnType<typeof useCritiques>;
