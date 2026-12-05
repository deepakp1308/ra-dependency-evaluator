# R&A Dependency Request Evaluator

<!-- pm-agent-operating-guide:start -->
## Deciding whether to accept a cross-team dependency

The evaluator helps a receiving PM decide whether a partner request belongs on the roadmap now, needs a narrower commitment, or needs more evidence. It applies five gates covering the customer problem, supporting evidence, strategy, target users and available capacity. Its verdict gives the requesting team an explanation and the follow-up that could change the answer. [Invocable Cursor skill](skill/SKILL.md) · [Evaluation framework](skill/evaluation-framework.md)

| Where dependency reviews lose time | How the evaluation helps |
| --- | --- |
| A request can arrive as a preferred implementation with little evidence of the underlying problem. Accepting it immediately may commit a team to avoidable work. | The problem and evidence gates distinguish a documented customer need from an assumption the requester can test. |
| Requests can appear strategically relevant when viewed individually, even when several compete for the same people. | The evaluator scores strategic fit and asks what accepting the work would displace. The PM can discuss an explicit trade-off with the sponsor. |
| A vague refusal produces another round of meetings. A vague approval can leave each team expecting a different deliverable. | The verdict includes rationale, unresolved questions, next steps and conditions for reconsideration, which can shorten the path to an actionable agreement. |

### From request to disposition

In Cursor the skill reads the evaluation framework and strategy context, examines one or more requests and produces a gate-by-gate decision record. Calibration rules constrain the recommendation when capacity is tight or proof is missing. Escalation triggers return consequential choices to the responsible PM. The web interface exposes the stored evaluations through a summary and detail views. Use the Cursor entry point for a new assessment. [Strategy context](skill/strategy-context.md) · [Skill and escalation rules](skill/SKILL.md) · [Stored evaluations](lib/completed-evaluations.ts) · [Web interface](app/page.tsx)

Six completed evaluation records show how the framework handled differing evidence and capacity constraints. Conditional commitments and requests for further evidence are legitimate outputs. The records establish that assessments were prepared. A receiving team’s actual capacity allocation and delivery outcome need separate confirmation. [Completed verdicts and rationales](evaluations/q4-integrations-verdicts.md)

### Component responsibilities and design choices

The evaluator is a sequential decision workflow within a Cursor skill. The PM supplies the request. The skill parses the ask, proof points, affected customers, timeframe and requested contribution, then applies the following gates in order. Each gate changes what the PM can responsibly decide. [Invocation and output contract](skill/SKILL.md)

| Decision gate | Input | Transformation and output |
| --- | --- | --- |
| 1. Customer problem | Request, affected persona or segment and reported pain | Separate the proposed implementation from the underlying customer need. An unidentified problem produces a no-commit rationale. [Problem criteria](skill/evaluation-framework.md) |
| 2. Evidence | Research, telemetry, comparisons or experiment results supplied with the request | Test whether the evidence supports this intervention. If it is inadequate, return specific questions the requester can answer. [Evidence criteria](skill/evaluation-framework.md) |
| 3. Strategy | Proposed mechanism and the current strategy context | Connect the requested change to a named priority and score its contribution. A weak or purely verbal connection cannot carry the request through this gate. [Strategy context](skill/strategy-context.md) |
| 4. Target user fit | Intended audience and expected benefit | Evaluate the match to the priority customer segment. A wider addressable market still needs a defensible explanation of value to the receiving team. [Segment criteria](skill/evaluation-framework.md) |
| 5. Capacity and disposition | Scope, timing, committed work and results from earlier gates | Evaluate displacement, deferral and a lighter version. Produce a verdict, conditions, the next action and escalation flags. A batch review can also surface cumulative capacity pressure. [Disposition rules](skill/SKILL.md) |

The short-circuit rules save review effort on poorly evidenced asks, but may disadvantage early ideas whose value needs discovery. The follow-up questions give a sponsor a concrete way to improve the case. A shared framework makes comparisons consistent within a planning cycle. Its conclusions can drift if the strategy context outlives the quarter, so update that context before applying the gates to a new plan.

**Expected effect on product development.** A structured first pass should reduce repeated clarification between teams. Offering a smaller experiment or lighter dependency could preserve a promising idea under capacity constraints. Earlier agreement on scope and trade-offs might shorten time from request to a staffed test. Count time waiting on both teams and check whether revisions or downstream rework offset the apparent gain.

### Measure value

- **Time to actionable disposition.** Measure median business days between a complete request and a recorded verdict with an owner or explicit next question. Track how long the requester spends supplying missing information.
- **Review consistency.** Blind two PMs to the stored verdicts and have them independently score a mix of accepted, conditional and incomplete requests. Compare agreement by gate and record why they differ.
- **Decision durability.** After a planning cycle, count reviewed requests reopened because of missing evidence, misunderstood scope or unrecognized capacity constraints. Compare with similar requests before adoption. Log useful reversals when new information arrives so healthy learning is visible.
<!-- pm-agent-operating-guide:end -->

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
