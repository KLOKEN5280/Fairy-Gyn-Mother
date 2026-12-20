import expertsJson from "@/data/experts.json";
import episodesJson from "@/data/episodes.json";
import partnersJson from "@/data/partners.json";

export type Space = "Advocacy" | "Education" | "Innovation";

export interface Expert {
  id: string;
  name: string;
  title: string;
  spaces: Space[];
  expertise: string[];
  availableFor: string[];
  /** Karla's own 1-5 rating of this person. Used to rank matches. */
  karlaRating: number;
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

/**
 * Ranks experts for a request. Score = keyword overlap with expertise/title/bio
 * (x3 per hit), +4 if they are available for the requested role, +2 per matching
 * space, plus Karla's rating. Higher is better.
 */
export function rankExperts(opts: { query?: string; role?: string; space?: string }): Array<Expert & { score: number }> {
  const words = (opts.query ?? "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2);
  return experts
    .map((e) => {
      const haystack = [e.title, e.bio, ...e.expertise].join(" ").toLowerCase();
      let score = e.karlaRating;
      for (const w of words) if (haystack.includes(w)) score += 3;
      if (opts.role && e.availableFor.some((a) => a.toLowerCase().includes(opts.role!.toLowerCase()))) score += 4;
      if (opts.space && e.spaces.includes(opts.space as Space)) score += 2;
      return { ...e, score };
    })
    .sort((a, b) => b.score - a.score);
}
