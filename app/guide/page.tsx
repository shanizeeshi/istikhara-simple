"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Header } from "@/components/Header";
import { StepIndicator } from "@/components/StepIndicator";

const steps = [
  {
    title: "Salawat",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    english: "Allahumma salli ala Muhammad wa aali Muhammad",
  },
  {
    title: "Surah Ikhlas 3x",
    arabic: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ٱللَّهُ ٱلصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
    english:
      "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born. Nor is there to Him any equivalent.",
  },
  {
    title: "Salawat Again 3x",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    english: "Repeat the salawat three times with presence and calm.",
  },
  {
    title: "Dua #8",
    arabic:
      "اَللّٰهُمَّ اِنِّيْ اَسْتَخِيْرُكَ بِعِلْمِكَ وَاَسْتَقْدِرُكَ بِقُدْرَتِكَ وَاَسْاَلُكَ مِنْ فَضْلِكَ الْعَظِيْمِ فَاِنَّكَ تَقْدِرُ وَلاَ اَقْدِرُ وَتَعْلَمُ وَلاَ اَعْلَمُ وَاَنْتَ عَلاَّمُ الْغُيُوْبِ اَللّٰهُمَّ اِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ خَيْرٌ لِّيْ فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ فَاقْدُرْهُ لِيْ وَيَسِّرْهُ لِيْ ثُمَّ بَارِكْ لِيْ فِيْهِ وَاِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ شَرٌّ لِّيْ فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ فَاصْرِفْهُ عَنِّيْ وَاصْرِفْنِيْ عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ اَرْضِنِيْ بِهِ",
    english:
      "O Allah, I seek Your guidance by Your knowledge, and I seek ability by Your power, and I ask You from Your immense favor. For You are able and I am not, You know and I do not, and You are the Knower of the unseen. O Allah, if You know that this matter is good for me in my religion, my livelihood, and the outcome of my affairs, then decree it for me, make it easy for me, and bless it for me. And if You know that this matter is bad for me in my religion, my livelihood, and the outcome of my affairs, then turn it away from me and turn me away from it, and decree for me what is good wherever it may be, and make me content with it.",
  },
  {
    title: "Final Salawat 3x",
    arabic: "اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
    english: "Complete the prayer with salawat three times.",
  },
  {
    title: "Open the Quran",
    arabic: "",
    english: "Now open your Quran to a random page with a composed heart.",
  },
  {
    title: "Proceed to Interpretation",
    arabic: "",
    english: "When you have the page, continue to capture the first ayah at the top of the right-hand page.",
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
