import expertsJson from "@/data/experts.json";
import episodesJson from "@/data/episodes.json";
import partnersJson from "@/data/partners.json";
import { ENDORSEMENTS, LANES, type Endorsement, type Lane } from "@/lib/taxonomy";

export type Space = "Advocacy" | "Education" | "Innovation";

export interface Expert {
  id: string;
  name: string;
  /** MD, DO, NP, DPT, RD, patient advocate, organization… */
  credential: string;
  title: string;
  lanes: Lane[];
  /** Physicians only; empty otherwise. */
  specialty: string;
  spaces: Space[];
  /** From TOPIC_GROUPS in lib/taxonomy.ts. First one is the primary topic. */
  topics: string[];
  availableFor: string[];
  /** How Karla knows this person. Only Karla sets "recommended" or "known". */
  endorsement: Endorsement;
  bio: string;
  link: string;
  sample: boolean;
  /** false = only the owner console sees this person (not the public site or concierge). */
  public: boolean;
}

export interface Episode {
  number: number;
  title: string;
  guest: string;
  guestTitle: string;
  summary: string;
  status: string;
  listenUrl: string;
}

export interface Partner {
  name: string;
  url: string;
  about: string;
  space: Space;
}

/** Everyone, including private entries. Use only in owner-only code. */
export const allExperts = expertsJson as Expert[];
/** People who may appear on the public site and in the public concierge. */
export const experts = allExperts.filter((e) => e.public !== false);
export const episodes = episodesJson as Episode[];
export const partners = partnersJson as Partner[];

/** One-line description used in AI prompts. */
export function describeExpert(e: Expert): string {
  return [
    `${e.name}${e.sample ? " [sample]" : ""}${e.public === false ? " [private]" : ""}`,
    e.title,
    `lanes: ${e.lanes.map((l) => LANES[l] ?? l).join(", ")}`,
    e.specialty ? `specialty: ${e.specialty}` : "",
    `topics: ${e.topics.join(", ")}`,
    `available for: ${e.availableFor.join(", ")}`,
    `status: ${ENDORSEMENTS[e.endorsement]?.label ?? "Directory member"}`,
  ]
    .filter(Boolean)
    .join(" | ");
}

/**
 * Ranks experts for a request. Score = keyword overlap with topics/title/bio/specialty
 * (x3 per hit), +4 if available for the requested role, +2 for a matching space,
 * plus a boost for Karla's recommendation (recommended > known personally > member).
 * Members are always included, so nobody is shut out by not knowing Karla.
 */
export function rankExperts(
  list: Expert[],
  opts: { query?: string; role?: string; space?: string },
): Array<Expert & { score: number }> {
  const words = (opts.query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2);
  return list
    .map((e) => {
      const haystack = [e.title, e.bio, e.specialty, ...e.topics].join(" ").toLowerCase();
      let score = ENDORSEMENTS[e.endorsement]?.rankBoost ?? 0;
      for (const w of words) if (haystack.includes(w)) score += 3;
      if (opts.role && e.availableFor.some((a) => a.toLowerCase().includes(opts.role!.toLowerCase()))) score += 4;
      if (opts.space && e.spaces.includes(opts.space as Space)) score += 2;
      return { ...e, score };
    })
    .sort((a, b) => b.score - a.score);
}
