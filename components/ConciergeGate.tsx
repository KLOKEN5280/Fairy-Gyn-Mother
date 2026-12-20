"use client";

import { useState } from "react";
import Chat from "./Chat";

export default function ConciergeGate() {
  const [agreed, setAgreed] = useState(false);

  if (!agreed) {
    return (
      <div className="disclaimer">
        <p>
          <strong>Before you start:</strong> the concierge is an AI assistant that helps you find people, organizations
          and resources in women&apos;s health. It does not give medical advice, and it is not a substitute for your own
          clinician. Please don&apos;t share personal health details. If you are having an emergency, call 911 (or 988 for
          a mental health crisis in the US).
        </p>
        <label style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <input type="checkbox" onChange={(e) => setAgreed(e.target.checked)} />I understand and want to continue
        </label>
      </div>
    );
  }

  return (
    <Chat
      endpoint="/api/matchmaker"
      greeting="Hi, I'm the Fairy Gyn Mother concierge. Tell me who or what you're looking for: a speaker, a board member, an advocate, an organization, or a resource. I'll point you to the right people."
      placeholder="e.g. I need a menopause expert for a panel in March"
    />
  );
}
