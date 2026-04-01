import Link from "next/link";
import { Header } from "@/components/Header";

export default function HomePage() {
  return (
    <main className="page-shell justify-between">
      <div>
        <Header
          subtitle="Istikhara Simple helps you seek divine guidance through the Quran with a respectful guide, private device storage, and AI-assisted verse context."
        />

        <section className="card fade-in space-y-5">
          <div>
            <p className="section-title">Welcome</p>
            <h2 className="mt-3 text-2xl font-semibold text-cream">A calm, mobile-first path through Istikhara</h2>
          </div>
          <p className="text-sm leading-7 text-cream/85">
            Begin with the traditional prayer flow, then capture the verse you land on and receive a contextual
            interpretation grounded in tafsir-aware language rather than personal opinion.
          </p>
          <div className="rounded-3xl border border-gold/20 bg-black/10 p-4">
            <p className="font-amiri text-right text-2xl leading-loose text-gold">
              وَشَاوِرْهُمْ فِي الْأَمْرِ فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ
            </p>
            <p className="mt-3 text-sm text-cream/70">
              Seek counsel, take means, and place trust in Allah. This app is meant to support that reflection with
              privacy and reverence.
            </p>
          </div>
        </section>
      </div>

      <div className="fade-in mt-8 space-y-3">
        <Link href="/guide" className="btn-primary w-full">
          Begin Istikhara
        </Link>
        <Link href="/history" className="btn-secondary w-full">
          View History
        </Link>
      </div>
    </main>
  );
}
