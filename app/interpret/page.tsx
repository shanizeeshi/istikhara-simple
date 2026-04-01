"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { saveLatestResult } from "@/lib/storage";
import { InterpretationResult } from "@/lib/types";

declare global {
  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognition;
    SpeechRecognition?: new () => SpeechRecognition;
  }

  interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    start: () => void;
    stop: () => void;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onend: (() => void) | null;
  }

  interface SpeechRecognitionEvent {
    results: SpeechRecognitionResultList;
  }

  interface SpeechRecognitionErrorEvent {
    error: string;
  }

  interface SpeechRecognitionResultList {
    [index: number]: SpeechRecognitionResult;
    length: number;
  }

  interface SpeechRecognitionResult {
    [index: number]: SpeechRecognitionAlternative;
    isFinal: boolean;
    length: number;
  }

  interface SpeechRecognitionAlternative {
    transcript: string;
  }
}

function fileToBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        resolve(result);
      } else {
        reject(new Error("Unable to read file"));
      }
    };
    reader.onerror = () => reject(new Error("Unable to read file"));
    reader.readAsDataURL(file);
  });
}

export default function InterpretPage() {
  const router = useRouter();
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [question, setQuestion] = useState("");
  const [surah, setSurah] = useState("");
  const [ayah, setAyah] = useState("");
  const [fileName, setFileName] = useState("");
  const [imageBase64, setImageBase64] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const SpeechRecognitionCtor = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) return;

    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const transcript = Array.from({ length: event.results.length }, (_, index) => event.results[index][0].transcript)
        .join(" ")
        .trim();
      setQuestion((prev) => `${prev} ${transcript}`.trim());
    };
    recognition.onerror = () => {
      setError("Voice input was not available for this browser session.");
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;

    return () => recognition.stop();
  }, []);

  function handleVoice() {
    if (!recognitionRef.current) {
      setError("Voice input is not supported in this browser.");
      return;
    }
    setError(null);
    setIsListening(true);
    recognitionRef.current.start();
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setError(null);
    try {
      const data = await fileToBase64(file);
      setImageBase64(data);
    } catch {
      setError("The image could not be read. Please try another photo.");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!question.trim()) {
      setError("Please enter the decision you are seeking guidance for.");
      return;
    }

    if (!imageBase64 && (!surah.trim() || !ayah.trim())) {
      setError("Add a Quran photo or enter a surah and ayah manually.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/interpret", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          image: imageBase64,
          surah,
          ayah: ayah ? Number(ayah) : undefined,
        }),
      });

      const data = (await response.json()) as InterpretationResult | { error?: string };
      if (!response.ok) {
        throw new Error("error" in data && data.error ? data.error : "Unable to generate an interpretation.");
      }

      saveLatestResult(data as InterpretationResult);
      router.push("/result");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-shell">
      <Header
        title="Set Intention"
        subtitle="Describe the decision, then capture the top ayah from the right-hand Quran page or enter the verse manually."
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <section className="card-light fade-in space-y-4">
          <div>
            <p className="section-title">Your Question</p>
            <h2 className="mt-2 text-xl font-semibold text-emerald-950">What decision are you seeking guidance for?</h2>
          </div>
          <textarea
            className="input min-h-36"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="e.g., Should I take the job offer in Dubai?"
          />
          <button type="button" onClick={handleVoice} className="btn-secondary w-full text-emerald-950">
            {isListening ? "Listening..." : "Use Voice Input"}
          </button>
        </section>

        <section className="card-light fade-in space-y-4">
          <div>
            <p className="section-title">Capture the Verse</p>
            <h2 className="mt-2 text-xl font-semibold text-emerald-950">
              Take a photo of the right-hand Quran page, first ayah at the top
            </h2>
          </div>

          <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-emerald-900/20 bg-white px-4 py-6 text-center">
            <span className="text-sm font-medium text-emerald-950">Choose camera or upload image</span>
            <span className="mt-2 text-xs text-slate-500">{fileName || "JPG, PNG, or HEIC supported by your browser"}</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>

          <div className="space-y-3 rounded-3xl bg-emerald-950/5 p-4">
            <p className="text-sm font-medium text-emerald-950">Or enter the verse manually</p>
            <input
              className="input"
              value={surah}
              onChange={(event) => setSurah(event.target.value)}
              placeholder="Surah name or number"
            />
            <input
              className="input"
              value={ayah}
              onChange={(event) => setAyah(event.target.value.replace(/[^\d]/g, ""))}
              placeholder="Ayah number"
              inputMode="numeric"
            />
          </div>
        </section>

        {error ? <p className="text-sm text-rose-200">{error}</p> : null}

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? "Generating Interpretation..." : "Get Interpretation"}
        </button>
      </form>
    </main>
  );
}
