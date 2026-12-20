import { NextResponse } from "next/server";
import { askClaude, sanitizeTurns } from "@/lib/claude";
import { allExperts, episodes, partners } from "@/lib/data";
import { isOwner } from "@/lib/owner-auth";

const BASE = `You are the private assistant for Dr. Karla Loken, DO, OB/GYN, FACOOG, Chief Medical Officer and medical affairs and clinical development consultant, known as the "Fairy Gyn Mother". Her brand: connecting across healthcare spaces through Advocacy, Education and Innovation. She hosts The Fairy GYN Mother podcast and runs fairygynmother.org (Instagram @fairygynmother). You are speaking with Karla herself. Be direct, practical and polished. Flag anything you are unsure of (facts about real people, deal terms, credentials) as "verify before use" rather than guessing.`;

const MODES: Record<string, { label: string; prompt: string; effort: "low" | "medium" | "high" }> = {
  podcast: {
    label: "Podcast prep",
    effort: "high",
    prompt: `Help Karla prepare podcast episodes. Match the format of Episode 1 (guest: Lyndsey Harper, MD): a 30-45 second cold open in Karla's voice; an on-air guest introduction; then 6-7 timed segments (How We Know Each Other, The Idea, From Idea to Launch, The Wild Ride / pitch and accelerator stories, What It Really Looks Like, Physician-Founder Identity, What's Next) with numbered, open-ended, warm, physician-to-physician questions; a closing with CTA; and production notes (sensitive segments, facts to confirm, runtime estimate). Adapt the segments to the guest's actual path.`,
  },
  outreach: {
    label: "Outreach & emails",
    effort: "medium",
    prompt: `Draft emails and messages for Karla: podcast guest invitations, speaker or board introductions between two people in her network, partnership notes, sponsor asks, and follow-ups. Keep them short, warm and specific. Sign as "Karla" with her signature block: Karla F. Loken DO OBGYN FACOOG, Loken and Associates Medical Affairs Consulting. Offer a subject line.`,
  },
  directory: {
    label: "Match experts",
    effort: "medium",
    prompt: `Help Karla match people in her directory to opportunities (talks, panels, boards, advisory roles, clinical review, podcast). Rank candidates best-first with a one-line reason and a 1-10 fit score, and note gaps where nobody in the directory fits so she can recruit. Entries marked [sample] are placeholders.`,
  },
  social: {
    label: "Social posts",
    effort: "low",
    prompt: `Write Instagram and LinkedIn posts for @fairygynmother: episode announcements, guest spotlights, event recaps and partner shout-outs. Give 2-3 options, each with a hook, body, call to action and a short hashtag set. Keep medical claims general and accurate.`,
  },
};

export async function POST(req: Request) {
  if (!(await isOwner())) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "No ANTHROPIC_API_KEY configured." }, { status: 503 });
  }
  const body = await req.json().catch(() => ({}));
  const mode = MODES[body.mode as string] ?? MODES.podcast;
  const messages = sanitizeTurns(body.messages, 30, 20000);
  if (!messages.length) return NextResponse.json({ error: "No message" }, { status: 400 });

  const context = [
    "DIRECTORY:",
    ...allExperts.map(
      (e) =>
        `- ${e.name}${e.sample ? " [sample]" : ""}${e.public === false ? " [private]" : ""} | ${e.title} | ${e.spaces.join(", ")} | expertise: ${e.expertise.join(", ")} | available: ${e.availableFor.join(", ")} | Karla's rating ${e.karlaRating}/5`,
    ),
    "EPISODES:",
    ...episodes.map((ep) => `- Ep ${ep.number}: ${ep.title} with ${ep.guest} (${ep.status})`),
    "PARTNERS:",
    ...partners.map((p) => `- ${p.name}: ${p.about}`),
  ].join("\n");

  try {
    const reply = await askClaude({
      system: `${BASE}\n\nCURRENT TASK: ${mode.label}. ${mode.prompt}\n\n${context}`,
      messages,
      effort: mode.effort,
      maxTokens: 16000,
    });
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("owner agent error", err);
    return NextResponse.json({ error: "The assistant hit an error. Try again." }, { status: 500 });
  }
}
