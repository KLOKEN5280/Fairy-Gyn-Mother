"use client";

import { useMemo, useState } from "react";
import type { Expert } from "@/lib/data";

const ROLES = ["talks", "panels", "boards", "advising", "podcast", "clinical review"];

export default function ExpertDirectory({ experts }: { experts: Expert[] }) {
  const [q, setQ] = useState("");
  const [space, setSpace] = useState("");
  const [role, setRole] = useState("");

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    return experts
      .filter((e) => !space || e.spaces.includes(space as Expert["spaces"][number]))
      .filter((e) => !role || e.availableFor.some((a) => a.includes(role)))
      .map((e) => {
        const hay = [e.name, e.title, e.bio, ...e.expertise].join(" ").toLowerCase();
        const hits = words.filter((w) => hay.includes(w)).length;
        return { e, hits, score: hits * 3 + e.karlaRating };
      })
      .filter((r) => !words.length || r.hits > 0)
      .sort((a, b) => b.score - a.score);
  }, [experts, q, space, role]);

  return (
    <>
      <div className="filters">
        <input
          type="search"
          placeholder="Search a topic, e.g. menopause, endometriosis, digital health"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ flex: "1 1 280px" }}
          aria-label="Search experts"
        />
        <select value={space} onChange={(e) => setSpace(e.target.value)} aria-label="Space">
          <option value="">All spaces</option>
          <option>Advocacy</option>
          <option>Education</option>
          <option>Innovation</option>
        </select>
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Available for">
          <option value="">Any role</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <p className="muted">
        {results.length} {results.length === 1 ? "person" : "people"}, ranked by topic match and the Fairy Gyn Mother rating.
      </p>
      <div className="grid">
        {results.map(({ e }) => (
          <article className="card" key={e.id}>
            <h3>{e.name}</h3>
            <p className="muted" style={{ marginTop: -8 }}>
              {e.title}
            </p>
            <p className="stars" aria-label={`Rated ${e.karlaRating} of 5`}>
              {"★".repeat(e.karlaRating)}
              {"☆".repeat(5 - e.karlaRating)}
            </p>
            <div>
              {e.spaces.map((s) => (
                <span className="pill gold" key={s}>
                  {s}
                </span>
              ))}
              {e.expertise.map((x) => (
                <span className="pill" key={x}>
                  {x}
                </span>
              ))}
            </div>
            <p>{e.bio}</p>
            <p className="muted">Available for: {e.availableFor.join(", ")}</p>
            {e.link && (
              <a href={e.link} target="_blank" rel="noopener noreferrer">
                Learn more
              </a>
            )}
          </article>
        ))}
      </div>
    </>
  );
}
