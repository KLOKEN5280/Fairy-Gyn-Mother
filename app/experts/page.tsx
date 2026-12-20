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
          Speakers, board members, advisors and advocates from the Fairy Gyn Mother network. Filter by space and role to
          find the right person for a talk, panel, board seat or podcast. Want an introduction? Use the Work With Me page.
        </p>
        <ExpertDirectory experts={experts} />
      </div>
    </section>
  );
}
