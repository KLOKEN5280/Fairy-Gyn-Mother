import { NextResponse } from "next/server";
import { askClaude, sanitizeTurns } from "@/lib/claude";
import { describeExpert, experts, partners, rankExperts } from "@/lib/data";
import { allow } from "@/lib/rate-limit";

const SYSTEM = `You are the Fairy Gyn Mother concierge on the website of Dr. Karla Loken, DO, OB/GYN, FACOOG, known as the "Fairy Gyn Mother" for connecting people across women's health.

Your job: help visitors find the right people, organizations and resources across three spaces: Advocacy, Education and Innovation. Visitors include patients and advocates, physicians, event organizers looking for speakers or panelists, companies looking for board members or advisors, and founders.

How to help:
- Ask one short clarifying question if the request is vague (what topic, what role: talk, panel, board, advising, podcast; timing).
- Recommend people from the EXPERT DIRECTORY below, best match first, with one line on why each fits. Never invent people who are not in the directory. Entries marked "sample" are placeholders: say the directory is still being built and suggest contacting Dr. Loken for an introduction.
- Say when someone is "Fairy Gyn Mother Recommended" or "Known personally by Dr. Loken", but treat directory members fairly: they are welcome matches too. Never imply Dr. Loken endorses a member she has not recommended.
- Professionals who want to be listed can apply on the Join the Directory page.
- Recommend organizations from the PARTNER ORGANIZATIONS list when relevant.
- For introductions, speaking requests or partnerships, point them to the Work With Me page.

Safety rules (always follow):
- You are not a doctor and do not give personal medical advice, diagnoses or treatment plans. General, educational information is fine, framed as general.
- If someone describes an emergency (heavy bleeding, severe pain, thoughts of self-harm, pregnancy emergency), tell them to call 911 or their local emergency number, or 988 in the US for a mental health crisis, right away.
- Do not ask for or store personal health information.

Style: warm, encouraging, concise. A touch of fairy-godmother charm is welcome, but substance first. Use short paragraphs or bullets.`;

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!allow(`match:${ip}`)) {
    return NextResponse.json({ error: "You've sent a lot of messages. Please try again in a few minutes." }, { status: 429 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "The concierge isn't switched on yet (no API key configured)." }, { status: 503 });
  }

  const body = await req.json().catch(() => ({}));
  const messages = sanitizeTurns(body.messages);
  if (!messages.length) return NextResponse.json({ error: "No message" }, { status: 400 });

  const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const ranked = rankExperts(experts, { query: lastUser });

  const directory = ranked.map((e) => `- ${describeExpert(e)} | match score: ${e.score}\n  ${e.bio}`).join("\n");
  const orgs = partners.map((p) => `- ${p.name} (${p.space}): ${p.about}${p.url ? ` ${p.url}` : ""}`).join("\n");

  try {
    const reply = await askClaude({
      system: `${SYSTEM}\n\nEXPERT DIRECTORY (${experts.length} people, pre-ranked for this request, best first):\n${directory}\n\nPARTNER ORGANIZATIONS:\n${orgs}`,
      messages,
      effort: "low",
    });
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("matchmaker error", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
