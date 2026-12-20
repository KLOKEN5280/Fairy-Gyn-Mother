import type { Metadata } from "next";

export const metadata: Metadata = { title: "Work With Me" };

const offers = [
  { title: "Speaking & panels", text: "Keynotes, panels and intimate events on women's health, physician entrepreneurship and connecting across healthcare spaces." },
  { title: "Introductions", text: "Find the right clinician, advocate or founder for your board, advisory panel, study or event." },
  { title: "Medical affairs & clinical development", text: "CMO-level guidance for women's health startups, from clinical strategy to KOL engagement." },
  { title: "Podcast guests & sponsors", text: "Pitch a guest or sponsor an episode of The Fairy GYN Mother." },
];

export default function WorkWithMe() {
  return (
    <section className="section">
      <div className="container">
        <h1>Work With Karla</h1>
        <p className="muted" style={{ maxWidth: 760 }}>
          Karla F. Loken, DO, OB/GYN, FACOOG, is a Chief Medical Officer and medical affairs and clinical development
          consultant for women&apos;s health startups, and a connector across industry, academia, advocacy and
          professional societies.
        </p>
        <div className="grid" style={{ marginTop: 24 }}>
          {offers.map((o) => (
            <div className="card" key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
        <div className="card" style={{ marginTop: 28 }}>
          <h2 style={{ marginTop: 0 }}>Get in touch</h2>
          <p>Email works best. Tell me who you are, what you need and your timing.</p>
          <a
            className="btn btn-primary"
            href="mailto:info@fairygynmother.org?subject=Fairy%20Gyn%20Mother%20inquiry"
          >
            Email info@fairygynmother.org
          </a>
        </div>
      </div>
    </section>
  );
}
