export type Sentiment = "positive" | "negative" | "neutral";

export type InterpretationResult = {
  question: string;
  surah: string;
  surahName: string;
  ayah: number;
  arabic: string;
  translation: string;
  interpretation: string;
  sentiment: Sentiment;
  surroundingContext: string;
  createdAt: string;
};

export type HistoryEntry = InterpretationResult & {
  id: string;
};
