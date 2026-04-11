# R&A Dependency Request Evaluator

Strategic gatekeeper for the Mailchimp Reporting & Analytics + AI Agent roadmap. Evaluates incoming dependency requests from partner product teams against Q4 FY26 priorities and returns a defensible **Commit / No-Commit / Need More Information** verdict.

## How It Works

Each request runs through **5 sequential gates**:

| Gate | What It Tests |
|------|--------------|
| G1 Customer Problem | Is there a real, articulated customer problem? |
| G2 Evidence | Is there proof this is the right solution? |
| G3 Pillar Alignment | Does it advance a strategic pillar? |
| G4 ICP Fit | Does it serve a priority ICP? |
| G5 Capacity | What does it displace? |

And scores against **9 strategic pillars** (Trusted Data, Analytics & AI, Platform Intelligence, Churn, MRR, Attriter Conversion, Acquisition, Retention, Scaling AI).

## Pre-Loaded Evaluations

The app includes evaluations of 6 Q4 Integrations dependency requests:

| # | Request | Verdict |
|---|---------|---------|
| 1 | Loyalty Vertical — AI Agent | NEED MORE INFO |
| 2 | Integration Recommendation in Agent | NEED MORE INFO |
| 3 | Ecomm Modernization Phase 2 | COMMIT |
| 4 | Subscriptions Vertical | NEED MORE INFO |
| 5 | Back In Stock Variant Reporting | CONDITIONAL COMMIT |
| 6 | Returns & Fulfillment Data | CONDITIONAL COMMIT |

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run new evaluations with AI, set one of these in `.env.local`:

```bash
ANTHROPIC_API_KEY=sk-ant-...    # Claude Opus (best)
OPENAI_API_KEY=sk-...           # GPT-4o
GOOGLE_GENERATIVE_AI_API_KEY=   # Gemini (free)
# Or use Ollama (default, no key needed)
```

## Tech Stack

- Next.js 16 (App Router)
- AI SDK v6 (multi-provider)
- Tailwind CSS
- TypeScript

## Cursor Skill

This project includes a Cursor skill at `skill/` that lets Claude evaluate dependency requests directly in conversation — no API keys needed. Just say "evaluate this dependency request" in Cursor.
