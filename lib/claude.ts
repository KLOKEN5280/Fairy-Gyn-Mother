import Anthropic from "@anthropic-ai/sdk";

// Reads ANTHROPIC_API_KEY from the environment (set it in Vercel project settings).
const client = new Anthropic();

export const MODEL = "claude-opus-5-5";

export type ChatTurn = { role: "user" | "assistant"; content: string };

/**
 * One call to Claude. Uses server-side fallbacks so a policy decline on a
 * borderline medical question is retried on another model instead of failing.
 */
export async function askClaude(opts: {
  system: string;
  messages: ChatTurn[];
  effort?: "low" | "medium" | "high";
  maxTokens?: number;
}): Promise<string> {
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: opts.maxTokens ?? 8000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: opts.effort ?? "low" },
    system: opts.system,
    messages: opts.messages,
  });

  if (response.stop_reason === "refusal") {
    return "I'm not able to help with that one. Please reach out to Dr. Loken directly through the Work With Me page.";
  }
  return response.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("")
    .trim();
}

/** Keeps only well-formed, size-limited turns from untrusted client input. */
export function sanitizeTurns(input: unknown, maxTurns = 20, maxChars = 4000): ChatTurn[] {
  if (!Array.isArray(input)) return [];
  const turns = input
    .filter(
      (t): t is ChatTurn =>
        !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string" && t.content.trim() !== "",
    )
    .slice(-maxTurns)
    .map((t) => ({ role: t.role, content: t.content.slice(0, maxChars) }));
  // The API requires the conversation to start with a user turn.
  while (turns.length && turns[0].role !== "user") turns.shift();
  return turns;
}
