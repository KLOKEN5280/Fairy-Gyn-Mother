import type { Metadata } from "next";
import ExpertDirectory from "@/components/ExpertDirectory";
import { experts } from "@/lib/data";

export const metadata: Metadata = { title: "Expert Directory" };

export default function Experts() {
  return (
    <section className="section">
      <div className="container">
        <h1>Expert Directory</h1>
        <p className="muted" style={{ maxWidth: 760 }}>
          Physicians, licensed professionals, patient advocates and wellness voices in women&apos;s health. Look for the{" "}
          <strong>Fairy Gyn Mother Recommended</strong> badge for people Dr. Loken knows and vouches for. The directory is
          open to everyone, so you&apos;ll also find members she hasn&apos;t met yet.
        </p>
        <ExpertDirectory experts={experts} />
      </div>
    </section>
  );
}
