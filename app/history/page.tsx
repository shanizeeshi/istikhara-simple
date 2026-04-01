"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { deleteHistoryEntry, getHistory } from "@/lib/storage";
import { HistoryEntry } from "@/lib/types";

export default function HistoryPage() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    setEntries(getHistory());
  }, []);

  function handleDelete(id: string) {
    deleteHistoryEntry(id);
    setEntries(getHistory());
    if (openId === id) {
      setOpenId(null);
    }
  }

  return (
    <main className="page-shell">
      <Header
        title="History"
        subtitle="Past Istikhara reflections remain on this device only and can be reviewed or removed at any time."
      />

      <div className="space-y-4">
        {entries.length === 0 ? (
          <section className="card text-center">
            <p className="text-sm text-cream/80">No saved Istikharas yet.</p>
          </section>
        ) : null}

        {entries.map((entry) => {
          const isOpen = openId === entry.id;
          return (
            <section key={entry.id} className="card fade-in space-y-3">
              <button
                type="button"
                className="w-full text-left"
                onClick={() => setOpenId(isOpen ? null : entry.id)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-gold/75">
                      {new Date(entry.createdAt).toLocaleString()}
                    </p>
                    <h2 className="mt-2 text-lg font-semibold text-cream">
                      {entry.surahName} ({entry.surah}) Ayah {entry.ayah}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-cream/75">{entry.question}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-2 text-xs uppercase tracking-[0.18em] text-gold">
                    {entry.sentiment}
                  </span>
                </div>
              </button>

              <p className="text-sm leading-7 text-cream/80">{entry.interpretation}</p>

              {isOpen ? (
                <div className="space-y-3 rounded-3xl border border-white/10 bg-black/10 p-4">
                  <p className="arabic-text text-xl">{entry.arabic}</p>
                  <p className="text-sm leading-7 text-cream/85">{entry.translation}</p>
                  <p className="text-sm leading-7 text-cream/75">{entry.surroundingContext}</p>
                </div>
              ) : null}

              <button type="button" onClick={() => handleDelete(entry.id)} className="text-sm text-rose-200">
                Delete
              </button>
            </section>
          );
        })}
      </div>
    </main>
  );
}
