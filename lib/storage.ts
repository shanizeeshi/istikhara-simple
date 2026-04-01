import { HistoryEntry, InterpretationResult } from "@/lib/types";

const HISTORY_KEY = "istikhara-simple-history";
const LATEST_RESULT_KEY = "istikhara-simple-latest";

function isBrowser() {
  return typeof window !== "undefined";
}

export function saveLatestResult(result: InterpretationResult) {
  if (!isBrowser()) return;
  window.sessionStorage.setItem(LATEST_RESULT_KEY, JSON.stringify(result));
}

export function getLatestResult(): InterpretationResult | null {
  if (!isBrowser()) return null;
  const raw = window.sessionStorage.getItem(LATEST_RESULT_KEY);
  return raw ? (JSON.parse(raw) as InterpretationResult) : null;
}

export function clearLatestResult() {
  if (!isBrowser()) return;
  window.sessionStorage.removeItem(LATEST_RESULT_KEY);
}

export function getHistory(): HistoryEntry[] {
  if (!isBrowser()) return [];
  const raw = window.localStorage.getItem(HISTORY_KEY);
  return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
}

export function saveHistoryEntry(result: InterpretationResult) {
  if (!isBrowser()) return;
  const current = getHistory();
  const entry: HistoryEntry = {
    ...result,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  };
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...current]));
}

export function deleteHistoryEntry(id: string) {
  if (!isBrowser()) return;
  const next = getHistory().filter((entry) => entry.id !== id);
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
}
