"use client";

import { useState } from "react";
import { LANES, ROLES, SPECIALTIES, TOPIC_GROUPS, type Lane } from "@/lib/taxonomy";

const ALL_TOPICS = Object.values(TOPIC_GROUPS).flat();
const TO = "info@fairygynmother.org";

export default function JoinForm() {
  const [f, setF] = useState({
    name: "",
    credential: "",
    title: "",
    specialty: "",
    primaryTopic: "",
    links: "",
    bio: "",
    disclosures: "",
    knowKarla: "",
  });
  const [lanes, setLanes] = useState<Lane[]>([]);
  const [topics, setTopics] = useState<string[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [opened, setOpened] = useState(false);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.value });
  const toggle = <T,>(list: T[], setList: (v: T[]) => void, v: T, max = 99) =>
    setList(list.includes(v) ? list.filter((x) => x !== v) : list.length < max ? [...list, v] : list);

  const isPhysician = lanes.includes("P2P") || lanes.includes("P2Pt");
  const ready = f.name.trim() && f.credential.trim() && lanes.length && f.primaryTopic && consent;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ready) return;
    const body = [
      `Name: ${f.name}`,
      `Credential: ${f.credential}`,
      `Title / organization: ${f.title}`,
      `Type(s): ${lanes.map((l) => LANES[l]).join(", ")}`,
      isPhysician ? `Specialty: ${f.specialty}` : "",
      `Primary topic: ${f.primaryTopic}`,
      `Other topics: ${topics.join(", ")}`,
      `Available for: ${roles.join(", ")}`,
      `Links: ${f.links}`,
      `Short bio: ${f.bio}`,
      `Industry relationships / disclosures: ${f.disclosures || "none listed"}`,
      `How I know Dr. Loken (optional): ${f.knowKarla}`,
      "",
      "I agree to be listed publicly in the Fairy Gyn Mother directory if approved.",
    ]
      .filter((l) => l !== "")
      .join("\n");
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(
      `Directory application: ${f.name}`,
    )}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form className="card form-grid" onSubmit={submit}>
      <label>
        Full name *
        <input value={f.name} onChange={set("name")} required />
      </label>
      <label>
        Credential * <span className="muted">(MD, DO, NP, CNM, PA, DPT, RD, PharmD, DC, patient advocate, coach…)</span>
        <input value={f.credential} onChange={set("credential")} required />
      </label>
      <label>
        Title and organization
        <input value={f.title} onChange={set("title")} />
      </label>

      <fieldset style={{ border: 0, padding: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 6 }}>Which best describes you? *</legend>
        <div className="checks">
          {Object.entries(LANES).map(([k, v]) => (
            <label key={k}>
              <input type="checkbox" checked={lanes.includes(k as Lane)} onChange={() => toggle(lanes, setLanes, k as Lane)} />
              {v}
            </label>
          ))}
        </div>
      </fieldset>

      {isPhysician && (
        <label>
          Specialty
          <select value={f.specialty} onChange={set("specialty")}>
            <option value="">Choose…</option>
            {SPECIALTIES.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Other</option>
          </select>
        </label>
      )}

      <label>
        Primary topic *
        <select value={f.primaryTopic} onChange={set("primaryTopic")} required>
          <option value="">Choose…</option>
          {Object.entries(TOPIC_GROUPS).map(([g, ts]) => (
            <optgroup key={g} label={g}>
              {ts.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>

      <fieldset style={{ border: 0, padding: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 6 }}>Up to three other topics</legend>
        <div className="checks" style={{ maxHeight: 220, overflowY: "auto" }}>
          {ALL_TOPICS.filter((t) => t !== f.primaryTopic).map((t) => (
            <label key={t}>
              <input type="checkbox" checked={topics.includes(t)} onChange={() => toggle(topics, setTopics, t, 3)} />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset style={{ border: 0, padding: 0 }}>
        <legend style={{ fontWeight: 600, marginBottom: 6 }}>Available for</legend>
        <div className="checks">
          {ROLES.map((r) => (
            <label key={r}>
              <input type="checkbox" checked={roles.includes(r)} onChange={() => toggle(roles, setRoles, r)} />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      <label>
        Links <span className="muted">(website, Instagram, TikTok, LinkedIn, YouTube, podcast, Substack)</span>
        <textarea rows={3} value={f.links} onChange={set("links")} />
      </label>
      <label>
        Short bio (2-3 sentences)
        <textarea rows={4} value={f.bio} onChange={set("bio")} />
      </label>
      <label>
        Industry relationships and disclosures{" "}
        <span className="muted">(speaker bureaus, advisory roles, brand partnerships, telehealth affiliations)</span>
        <textarea rows={3} value={f.disclosures} onChange={set("disclosures")} />
      </label>
      <label>
        How do you know Dr. Loken? <span className="muted">(optional; not required to join)</span>
        <input value={f.knowKarla} onChange={set("knowKarla")} />
      </label>
      <label style={{ flexDirection: "row", alignItems: "center", fontWeight: 400, gap: 8 }}>
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />I agree to be listed
        publicly if approved, and confirm this information is accurate. *
      </label>
      <div>
        <button className="btn btn-primary" disabled={!ready}>
          Send application
        </button>
        <p className="muted" style={{ marginTop: 8 }}>
          This opens your email app with your application filled in, addressed to {TO}. Press send there.
        </p>
        {opened && (
          <p>
            Didn&apos;t open? Email <a href={`mailto:${TO}`}>{TO}</a> with the details above.
          </p>
        )}
      </div>
    </form>
  );
}
