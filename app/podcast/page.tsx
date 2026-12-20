import type { Metadata } from "next";
import { episodes } from "@/lib/data";

export const metadata: Metadata = { title: "Podcast" };

export default function Podcast() {
  return (
    <section className="section">
      <div className="container">
        <h1>The Fairy GYN Mother Podcast</h1>
        <p className="muted" style={{ maxWidth: 720 }}>
          Candid, physician-to-physician conversations with the founders, clinicians and advocates changing women&apos;s
          health, hosted by Dr. Karla Loken.
        </p>
        <div className="grid" style={{ marginTop: 24 }}>
          {episodes.map((ep) => (
            <article className="card" key={ep.number}>
              <span className="pill gold">Episode {ep.number}</span>
              <span className="pill">{ep.status}</span>
              <h3>{ep.title}</h3>
              <p>
                <strong>{ep.guest}</strong>
                <br />
                <span className="muted">{ep.guestTitle}</span>
              </p>
              <p>{ep.summary}</p>
              {ep.listenUrl ? (
                <a className="btn btn-primary" href={ep.listenUrl} target="_blank" rel="noopener noreferrer">
                  Listen
                </a>
              ) : (
                <p className="muted">Listening link coming soon.</p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
