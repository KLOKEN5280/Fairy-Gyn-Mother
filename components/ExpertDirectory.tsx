"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Expert } from "@/lib/data";
import { ENDORSEMENTS, LANES, ROLES, TOPIC_GROUPS, type Lane } from "@/lib/taxonomy";

export default function ExpertDirectory({ experts }: { experts: Expert[] }) {
  const [q, setQ] = useState("");
  const [lane, setLane] = useState("");
  const [topic, setTopic] = useState("");
  const [role, setRole] = useState("");
  const [onlyRecommended, setOnlyRecommended] = useState(false);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
    const groupTopics = topic.startsWith("group:") ? TOPIC_GROUPS[topic.slice(6)] ?? [] : null;
    return experts
      .filter((e) => !lane || e.lanes.includes(lane as Lane))
      .filter((e) => !topic || (groupTopics ? e.topics.some((t) => groupTopics.includes(t)) : e.topics.includes(topic)))
      .filter((e) => !role || e.availableFor.includes(role))
      .filter((e) => !onlyRecommended || e.endorsement !== "member")
      .map((e) => {
        const hay = [e.name, e.title, e.bio, e.specialty, ...e.topics].join(" ").toLowerCase();
        const hits = words.filter((w) => hay.includes(w)).length;
        return { e, hits, score: hits * 3 + (ENDORSEMENTS[e.endorsement]?.rankBoost ?? 0) };
      })
      .filter((r) => !words.length || r.hits > 0)
      .sort((a, b) => b.score - a.score || a.e.name.localeCompare(b.e.name));
  }, [experts, q, lane, topic, role, onlyRecommended]);

  return (
    <>
      <div className="filters">
        <input
          type="search"
          placeholder="Search a name or topic, e.g. menopause, endometriosis"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ flex: "1 1 260px" }}
          aria-label="Search the directory"
        />
        <select value={lane} onChange={(e) => setLane(e.target.value)} aria-label="Type of voice">
          <option value="">All types</option>
          {Object.entries(LANES).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic" style={{ maxWidth: 280 }}>
          <option value="">All topics</option>
          {Object.entries(TOPIC_GROUPS).map(([group, topics]) => (
            <optgroup key={group} label={group}>
              <option value={`group:${group}`}>All of {group.toLowerCase()}</option>
              {topics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Available for">
          <option value="">Any role</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
        <label style={{ display: "flex", gap: 8, alignItems: "center", fontWeight: 400 }}>
          <input type="checkbox" checked={onlyRecommended} onChange={(e) => setOnlyRecommended(e.target.checked)} />
          Recommended or known personally
        </label>
      </div>
      <p className="muted">
        {results.length} {results.length === 1 ? "person" : "people"}. Fairy Gyn Mother Recommended and personally known
        professionals are listed first.
      </p>
      <div className="grid">
        {results.map(({ e }) => {
          const badge = ENDORSEMENTS[e.endorsement] ?? ENDORSEMENTS.member;
          return (
            <article className="card" key={e.id}>
              <span className={`badge badge-${e.endorsement}`}>
                {e.endorsement === "recommended" ? "✦ " : ""}
                {badge.label}
              </span>
              <h3 style={{ marginTop: 10 }}>{e.name}</h3>
              <p className="muted" style={{ marginTop: -8 }}>
                {e.title}
              </p>
              <div>
                {e.lanes.map((l) => (
                  <span className="pill gold" key={l}>
                    {LANES[l] ?? l}
                  </span>
                ))}
                {e.specialty && <span className="pill gold">{e.specialty}</span>}
                {e.topics.map((t) => (
                  <span className="pill" key={t}>
                    {t}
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
          );
        })}
      </div>
      <div className="card" style={{ marginTop: 28 }}>
        <h3 style={{ marginTop: 0 }}>Are you a women&apos;s health professional or advocate?</h3>
        <p>
          The directory is open to physicians, licensed professionals, advocates and wellness voices. You don&apos;t need
          to know Dr. Loken to be listed.
        </p>
        <Link className="btn btn-primary" href="/join">
          Join the directory
        </Link>
      </div>
    </>
  );
}
