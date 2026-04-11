import { generateText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { google } from "@ai-sdk/google";
import { EVALUATION_SYSTEM_PROMPT } from "@/lib/evaluation-prompt";
import type { DependencyRequest } from "@/lib/types";

function getModel() {
  if (process.env.ANTHROPIC_API_KEY) {
    const anthropic = createAnthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
    return anthropic("claude-opus-4-20250514");
  }
  if (process.env.OPENAI_API_KEY) {
    return createOpenAI()("gpt-4o");
  }
  if (process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return google("gemini-2.5-pro");
  }
  const ollama = createOpenAI({
    baseURL: process.env.OLLAMA_BASE_URL || "http://localhost:11434/v1",
    apiKey: "ollama",
  });
  return ollama(process.env.OLLAMA_MODEL || "gemma3:12b");
}

function buildUserPrompt(request: DependencyRequest): string {
  return `Evaluate the following dependency request:

REQUEST TITLE: ${request.title}
REQUESTER TEAM: ${request.requester}
REQUESTER PM: ${request.requesterPm}
ONE-LINE ASK: ${request.oneLinerAsk}

BUSINESS CASE:
${request.businessCase}

CUSTOMER PROBLEM STATEMENT:
${request.customerProblem}

PROOF POINTS / EVIDENCE:
${request.proofPoints}

QUANT SIZING:
${request.quantSizing}

DEPENDENCY SPECIFICS (What they need from R&A / AI Agent):
${request.dependencySpecifics}

REQUESTED TIMELINE: ${request.requestedTimeline}

STRATEGIC FRAMING (How requester maps to company priorities):
${request.strategicFraming}

Run this request through all 5 gates, score against all 9 pillars, apply the decision logic, check for escalation triggers, and return the structured verdict JSON.`;
}

export const maxDuration = 300;

export async function POST(req: Request) {
  try {
    const body: DependencyRequest = await req.json();
    const model = getModel();

    const { text } = await generateText({
      model,
      system: EVALUATION_SYSTEM_PROMPT,
      prompt: buildUserPrompt(body),
      temperature: 0.1,
    });

    let parsed;
    try {
      const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      return Response.json(
        { error: "Failed to parse evaluation result", raw: text },
        { status: 500 }
      );
    }

    return Response.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
