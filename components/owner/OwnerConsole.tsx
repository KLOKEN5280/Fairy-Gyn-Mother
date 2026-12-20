"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Chat from "../Chat";

const MODES = [
  {
    id: "podcast",
    label: "Podcast prep",
    greeting: "Who's the guest? Share their name, background and anything you know about how you met, and I'll draft a full episode script in the Episode 1 format.",
    placeholder: "e.g. Prep Episode 2 with Dr. ___, founder of ___",
  },
  {
    id: "outreach",
    label: "Outreach & emails",
    greeting: "Who are you writing to and why? I'll draft it in your voice with a subject line.",
    placeholder: "e.g. Invite ___ to be a guest on the podcast",
  },
  {
    id: "directory",
    label: "Match experts",
    greeting: "Describe the opportunity (talk, panel, board seat, advisory role) and I'll rank people from your directory and flag gaps.",
    placeholder: "e.g. A biotech needs a menopause KOL for their advisory board",
  },
  {
    id: "social",
    label: "Social posts",
    greeting: "What should we post about? I'll give you 2-3 options for Instagram and LinkedIn.",
    placeholder: "e.g. Announce Episode 1 with Lyndsey Harper",
  },
];

export default function OwnerConsole() {
  const router = useRouter();
  const [mode, setMode] = useState(MODES[0]);

  async function logout() {
    await fetch("/api/owner/logout", { method: "POST" });
    router.refresh();
  }

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <div className="tabs" role="tablist">
          {MODES.map((m) => (
            <button
              key={m.id}
              role="tab"
              aria-selected={m.id === mode.id}
              className={`tab ${m.id === mode.id ? "active" : ""}`}
              onClick={() => setMode(m)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <button className="btn btn-outline" onClick={logout}>
          Sign out
        </button>
      </div>
      <Chat
        endpoint="/api/owner/agent"
        extraBody={{ mode: mode.id }}
        resetKey={mode.id}
        greeting={mode.greeting}
        placeholder={mode.placeholder}
      />
      <div className="card" style={{ marginTop: 24 }}>
        <h3>Editing site content</h3>
        <p>
          Experts, episodes and partner organizations live in the <code>data/</code> folder of your GitHub repository
          (<code>experts.json</code>, <code>episodes.json</code>, <code>partners.json</code>). Edit a file on GitHub,
          commit, and Vercel republishes the site in about a minute. See <code>OWNER_GUIDE.md</code> in the repository.
        </p>
      </div>
    </>
  );
}
