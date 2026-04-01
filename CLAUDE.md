# Istikhara Simple — Build Instructions

## What to Build
A Next.js web app (mobile-first) that guides Muslims through Istikhara prayer and uses AI to interpret Quranic verses.

## Tech Stack
- Next.js 14+ (App Router)
- Tailwind CSS (dark/spiritual theme — deep greens, gold accents, clean Arabic typography)
- TypeScript
- Vercel deployment ready
- No database needed for MVP — use localStorage for session history

## Pages / Flow

### Page 1: Home/Welcome (`/`)
- Beautiful Islamic-themed landing page
- Brief explanation: "Istikhara Simple helps you seek divine guidance through the Quran"
- "Begin Istikhara" button → goes to /guide

### Page 2: Guided Dua (`/guide`)
Step-by-step interactive guide:
1. Salawat — "Allahumma salli ala Muhammad wa aali Muhammad" (Arabic + English) — checkbox "Done"
2. Surah Ikhlas 3x — Show full Arabic text + English — checkbox "Done"  
3. Salawat again 3x — checkbox "Done"
4. Dua #8 from Duas.org for Istikhara — Full Arabic + English. The dua text is:
   Arabic: "اَللّٰهُمَّ اِنِّيْ اَسْتَخِيْرُكَ بِعِلْمِكَ وَاَسْتَقْدِرُكَ بِقُدْرَتِكَ وَاَسْاَلُكَ مِنْ فَضْلِكَ الْعَظِيْمِ فَاِنَّكَ تَقْدِرُ وَلاَ اَقْدِرُ وَتَعْلَمُ وَلاَ اَعْلَمُ وَاَنْتَ عَلاَّمُ الْغُيُوْبِ اَللّٰهُمَّ اِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ خَيْرٌ لِّيْ فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ فَاقْدُرْهُ لِيْ وَيَسِّرْهُ لِيْ ثُمَّ بَارِكْ لِيْ فِيْهِ وَاِنْ كُنْتَ تَعْلَمُ اَنَّ هٰذَا الْاَمْرَ شَرٌّ لِّيْ فِيْ دِيْنِيْ وَمَعَاشِيْ وَعَاقِبَةِ اَمْرِيْ فَاصْرِفْهُ عَنِّيْ وَاصْرِفْنِيْ عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ اَرْضِنِيْ بِهِ"
   English: "O Allah, I seek Your guidance by Your knowledge, and I seek ability by Your power, and I ask You from Your immense favor. For You are able and I am not, You know and I do not, and You are the Knower of the unseen. O Allah, if You know that this matter is good for me in my religion, my livelihood, and the outcome of my affairs, then decree it for me, make it easy for me, and bless it for me. And if You know that this matter is bad for me in my religion, my livelihood, and the outcome of my affairs, then turn it away from me and turn me away from it, and decree for me what is good wherever it may be, and make me content with it."
5. Final Salawat 3x — checkbox "Done"
6. "Now open your Quran to a random page" — instruction
7. "I've opened the Quran" button → goes to /interpret

### Page 3: Set Intention + Capture (`/interpret`)
Two sections:
1. **Your Question** — Text area: "What decision are you seeking guidance for?"
   - Also include a mic button for voice input using browser Web Speech API (speech-to-text)
   - Placeholder: "e.g., Should I take the job offer in Dubai?"
2. **Capture the Verse** — 
   - "Take a photo of the RIGHT-HAND page of your Quran (the first ayah at the top)"
   - Camera/file upload button (use <input type="file" accept="image/*" capture="environment">)
   - OR manual entry: Surah name/number + Ayah number (dropdown/input)
   - "Get Interpretation" button → calls API → goes to /result

### Page 4: Result (`/result`)
- Show: Surah name + Ayah number
- Arabic text of the ayah (large, beautiful font)
- English translation
- **AI Contextual Interpretation** — mapped to their question, with:
  - ✅ Positive / ❌ Negative / ⚖️ Neutral indicator (large, clear)
  - Explanation paragraph connecting verse meaning to their question
  - Relevant surrounding ayahs if applicable
- "Do Another Istikhara" button (for A/B comparison)
- "Save to History" button (saves to localStorage)
- Share button (copy interpretation as text)

### Page 5: History (`/history`)
- List of past istikharas from localStorage
- Each entry: date, question, surah/ayah, result (positive/negative/neutral), brief interpretation
- Tap to expand full interpretation
- Delete individual entries

## API Route (`/api/interpret`)
POST endpoint that:
1. Accepts: { question: string, image?: base64string, surah?: string, ayah?: number }
2. If image provided: use AI vision to identify the surah/ayah from the photo
3. Use AI to:
   - Identify the verse (from image or manual input)
   - Provide Arabic text + English translation
   - Interpret in context of the user's question
   - Determine positive/negative/neutral
   - Check surrounding ayahs for additional context
4. Return: { surah, surahName, ayah, arabic, translation, interpretation, sentiment, surroundingContext }

For the AI backend, use OpenAI API (gpt-4o for vision + interpretation).
Use environment variable OPENAI_API_KEY.
If no image, just use the surah/ayah input to look up and interpret.

## Design
- Mobile-first (90% of users will be on phones)
- Islamic aesthetic: deep emerald green (#064e3b), gold accents (#d4af37), cream background (#fefce8)
- Arabic text: use a proper Arabic font (Amiri from Google Fonts)
- English: Inter or similar clean font
- Subtle bismillah at the top of each page
- No heavy imagery — clean, minimal, spiritual
- Progress indicator on the guide page (step 1 of 5, etc.)
- Smooth transitions between pages

## Important Notes
- This is a spiritual tool — tone must be respectful, reverent
- AI interpretation should reference tafsir concepts, not personal opinion
- Privacy messaging: "Your questions stay on your device. We don't store anything."
- The app does NOT replace the spiritual act — it enhances understanding
- RTL support for Arabic text sections

## Files to Create
- package.json with all deps
- next.config.js  
- tailwind.config.ts
- tsconfig.json
- app/layout.tsx (root layout with fonts, metadata)
- app/page.tsx (home)
- app/guide/page.tsx (guided dua)
- app/interpret/page.tsx (question + photo capture)
- app/result/page.tsx (interpretation result)
- app/history/page.tsx (saved istikharas)
- app/api/interpret/route.ts (AI backend)
- lib/storage.ts (localStorage helpers)
- components/Header.tsx
- components/StepIndicator.tsx
- public/favicon.ico (optional)
- .gitignore
- README.md

After building, commit everything to git, create GitHub repo "istikhara-simple" under shanizeeshi, push, and deploy to Vercel.

When completely finished, run this command to notify me:
openclaw system event --text "Done: Istikhara Simple web app built and deployed to Vercel" --mode now
