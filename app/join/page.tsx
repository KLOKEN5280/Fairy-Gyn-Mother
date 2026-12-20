import type { Metadata } from "next";
import JoinForm from "@/components/JoinForm";

export const metadata: Metadata = { title: "Join the Directory" };

export default function Join() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 820 }}>
        <h1>Join the Directory</h1>
        <p>
          The Fairy Gyn Mother directory is open to physicians, licensed professionals, patient advocates and wellness
          voices working to improve women&apos;s health. You don&apos;t need to know Dr. Loken to be listed.
        </p>
        <div className="card" style={{ marginBottom: 24 }}>
          <h3 style={{ marginTop: 0 }}>How listings work</h3>
          <ul>
            <li>
              <span className="badge badge-member">Directory member</span> Every approved applicant is listed as a
              member and can be matched to talks, panels, boards and collaborations.
            </li>
            <li style={{ marginTop: 8 }}>
              <span className="badge badge-known">Known personally by Dr. Loken</span> and{" "}
              <span className="badge badge-recommended">✦ Fairy Gyn Mother Recommended</span> are added only by Dr. Loken
              herself, for people she knows and vouches for.
            </li>
            <li style={{ marginTop: 8 }}>Applications are reviewed before they go live. Disclosures help us stay transparent.</li>
            <li style={{ marginTop: 8 }}>An affiliate program is coming. Members will hear about it first.</li>
          </ul>
        </div>
        <JoinForm />
      </div>
    </section>
  );
}
