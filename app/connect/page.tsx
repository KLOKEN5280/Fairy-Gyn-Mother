import type { Metadata } from "next";
import { partners } from "@/lib/data";

export const metadata: Metadata = { title: "Connect" };

export default function Connect() {
  return (
    <section className="section">
      <div className="container">
        <h1>Connect</h1>
        <p className="muted" style={{ maxWidth: 720 }}>
          Organizations doing important work for women&apos;s health. Fairy Gyn Mother is here to complement them and help
          patients, physicians and partners find each other.
        </p>
        <div className="grid" style={{ marginTop: 24 }}>
          {partners.map((p) => (
            <article className="card" key={p.name}>
              <span className="pill gold">{p.space}</span>
              <h3>{p.name}</h3>
              <p>{p.about}</p>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  Visit {p.name} →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
