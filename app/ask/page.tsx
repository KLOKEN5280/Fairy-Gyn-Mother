import type { Metadata } from "next";
import ConciergeGate from "@/components/ConciergeGate";

export const metadata: Metadata = { title: "Ask the Concierge" };

export default function Ask() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <h1>Ask the Concierge</h1>
        <p className="muted">
          Looking for a speaker, a board member, an advocate or the right organization? Describe what you need and the
          Fairy Gyn Mother concierge will point you in the right direction.
        </p>
        <ConciergeGate />
      </div>
    </section>
  );
}
