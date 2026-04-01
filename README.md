# Istikhara Simple

A mobile-first Next.js app that guides users through Istikhara prayer and offers an AI-assisted Quran verse interpretation flow.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- OpenAI API (`gpt-4o`)
- localStorage/sessionStorage for local-only persistence

## Setup

1. Install dependencies:

```bash
npm install
```

2. Add environment variables:

```bash
OPENAI_API_KEY=your_key_here
```

3. Run locally:

```bash
npm run dev
```

## Included Flow

- `/` landing page
- `/guide` guided Istikhara steps
- `/interpret` question input, voice capture, image upload, manual verse entry
- `/result` AI interpretation and save/share actions
- `/history` local-only saved reflections
- `/api/interpret` OpenAI-powered verse identification and interpretation endpoint
