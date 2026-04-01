"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { StepIndicator } from "@/components/StepIndicator";

const steps = [
  {
    title: "Surah Al-Ikhlas (3 times)",
    arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
    english:
      "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent. — Recite 3 times.",
  },
  {
    title: "Salawat (3 times)",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    english: "Allahumma salli ala Muhammad wa aali Muhammad — Recite 3 times.",
  },
  {
    title: "Dua for Istikhara",
    arabic:
      "اَللّٰهُمَّ اِنّى تَفَاْلْتُ بِكِتَابِكَ وَ تَوَكَّلْتُ عَلَيْكَ فَاَرِنِىْ مِنْ كِتَابِكَ مَا هُوَ مَكْتُوْبٌ مِنْ سِرِّكَ الْمَكْنُوْنِ فِىْ غَيْبِكَ",
    english:
      "ALLAAHUMMA INNEE TAFAA-ALTU BIKITAABIKA WA TAWAKKALTU A'LAYKA FA-ARINEE MIN KITAABIKA MAA HUWA MAKTOOBUN MIN SIRRIKAL MAKANOONI FEE GHAYBIKA — O Allah, I seek good omen from Your Book and I rely upon You. So show me from Your Book what is written from Your hidden secret in Your unseen.",
  },
  {
    title: "Open the Quran",
    arabic: "",
    english: "Now open the Holy Quran to a random page. The first line of the right-hand page is your Istikhara.",
  },
];

export default function GuidePage() {
  const [completed, setCompleted] = useState<boolean[]>(() => steps.map(() => false));

  const currentStep = useMemo(() => {
    const firstUnchecked = completed.findIndex((value) => !value);
    return firstUnchecked === -1 ? steps.length : firstUnchecked + 1;
  }, [completed]);

  function toggleStep(index: number) {
    setCompleted((prev) => prev.map((value, currentIndex) => (currentIndex === index ? !value : value)));
  }

  const allDone = completed.every(Boolean);

  return (
    <main className="page-shell">
      <Header
        title="Guided Dua"
        subtitle="Move through each step slowly. The guide is here to support reverence, not rush it."
      />
      <StepIndicator current={currentStep} total={steps.length} />

      <div className="space-y-4">
        {steps.map((step, index) => (
          <section key={step.title} className="card fade-in space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-title">Step {index + 1}</p>
                <h2 className="mt-2 text-xl font-semibold text-cream">{step.title}</h2>
              </div>
              <label className="flex items-center gap-2 rounded-full border border-gold/30 px-3 py-2 text-xs text-gold">
                <input
                  type="checkbox"
                  checked={completed[index]}
                  onChange={() => toggleStep(index)}
                  className="h-4 w-4 rounded border-gold/60 bg-transparent text-gold focus:ring-gold"
                />
                Done
              </label>
            </div>

            {step.arabic ? <p className="arabic-text rounded-3xl bg-black/10 p-4">{step.arabic}</p> : null}
            <p className="text-sm leading-7 text-cream/85">{step.english}</p>
          </section>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        <Link href="/interpret" className={`w-full ${allDone ? "btn-primary" : "btn-secondary opacity-70"}`}>
          I&apos;ve opened the Quran
        </Link>
        {!allDone ? (
          <p className="text-center text-xs leading-5 text-cream/65">
            You can continue whenever you are ready. The checklist is for focus, not enforcement.
          </p>
        ) : null}
      </div>
    </main>
  );
}
