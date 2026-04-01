"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { getLatestResult, saveHistoryEntry } from "@/lib/storage";
import { InterpretationResult, Sentiment } from "@/lib/types";

const sentimentMap: Record<Sentiment, { label: string; icon: string; tone: string }> = {
  positive: { label: "Positive", icon: "✅", tone: "text-emerald-200" },
  negative: { label: "Negative", icon: "❌", tone: "text-rose-200" },
  neutral: { label: "Neutral", icon: "⚖️", tone: "text-amber-100" },
};

export default function ResultPage() {
  const [result, setResult] = useState<InterpretationResult | null>(null);
  const [saved, setSaved] = useState(false);
  const [shareState, setShareState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    setResult(getLatestResult());
  }, []);

  const sentiment = useMemo(() => (result ? sentimentMap[result.sentiment] : null), [result]);

  async function handleShare() {
    if (!result) return;
    const payload = [
      `Question: ${result.question}`,
      `Verse: ${result.surahName} (${result.surah}) ${result.ayah}`,
      `Sentiment: ${result.sentiment}`,
      `Translation: ${result.translation}`,
      `Interpretation: ${result.interpretation}`,
      `Context: ${result.surroundingContext}`,
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(payload);
      setShareState("copied");
    } catch {
      setShareState("error");
    }
  }

  function handleSave() {
    if (!result) return;
    saveHistoryEntry(result);
    setSaved(true);
  }

  if (!result || !sentiment) {
    return (
      <main className="page-shell">
        <Header title="Result" subtitle="No interpretation is currently loaded in this browser session." />
        <div className="card space-y-4 text-center">
          <p className="text-sm text-cream/80">Start from the interpretation page to generate a result.</p>
          <Link href="/interpret" className="btn-primary w-full">
            Go to Interpretation
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <Header title="Result" subtitle="Read the verse and interpretation with calm reflection before acting." />

      <section className="card fade-in space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="section-title">Verse</p>
            <h2 className="mt-2 text-2xl font-semibold text-cream">
              {result.surahName} ({result.surah}) Ayah {result.ayah}
            </h2>
          </div>
          <div className={`rounded-full border border-white/10 px-4 py-2 text-sm font-semibold ${sentiment.tone}`}>
            {sentiment.icon} {sentiment.label}
          </div>
        </div>
        <p className="arabic-text rounded-3xl bg-black/10 p-4">{result.arabic}</p>
        <p className="rounded-3xl bg-white/10 p-4 text-sm leading-7 text-cream/90">{result.translation}</p>
      </section>

      <section className="card fade-in mt-4 space-y-4">
        <div>
          <p className="section-title">AI Contextual Interpretation</p>
          <p className="mt-2 text-sm leading-7 text-cream/85">{result.interpretation}</p>
        </div>
        <div className="rounded-3xl border border-gold/20 bg-black/10 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-gold/80">Surrounding Context</p>
          <p className="mt-2 text-sm leading-7 text-cream/80">{result.surroundingContext}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-gold/80">Your Question</p>
          <p className="mt-2 text-sm leading-7 text-cream/85">{result.question}</p>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-3">
        <button type="button" onClick={handleSave} className="btn-primary w-full" disabled={saved}>
          {saved ? "Saved to History" : "Save to History"}
        </button>
        <button type="button" onClick={handleShare} className="btn-secondary w-full">
          {shareState === "copied" ? "Copied" : shareState === "error" ? "Copy Failed" : "Share"}
        </button>
        <Link href="/interpret" className="btn-secondary w-full">
          Do Another Istikhara
        </Link>
      </div>
    </main>
  );
}
