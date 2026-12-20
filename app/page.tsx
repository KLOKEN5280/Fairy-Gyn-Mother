import Link from "next/link";
import { episodes } from "@/lib/data";

const spaces = [
  {
    name: "Advocacy",
    text: "Linking patients, advocates and physicians so women's voices shape care, research and policy.",
  },
  {
    name: "Education",
    text: "Trusted, clinician-led conversations that make women's health easier to understand and act on.",
  },
  {
    name: "Innovation",
    text: "Connecting founders, industry and clinicians to build the products and services women need.",
  },
];

export default function Home() {
  const latest = episodes[0];
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="sparkle">✦ Dr. Karla Loken, DO, OB/GYN, FACOOG</p>
          <h1>Your Fairy Gyn Mother in women&apos;s health</h1>
          <p className="lead">
            Connecting across healthcare spaces through Advocacy, Education and Innovation. A podcast, a trusted network,
            and a place to find the right people to move women&apos;s health forward.
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/experts">
              Find an expert
            </Link>
            <Link className="btn btn-ghost" href="/podcast">
              Listen to the podcast
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Connecting across healthcare spaces</h2>
          <div className="grid">
            {spaces.map((s) => (
              <div className="card" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <h2>Why &quot;Fairy Gyn Mother&quot;?</h2>
          <p style={{ maxWidth: 760 }}>
            The name was coined by a colleague at ACOG who said she had never met anyone who knew Karla that Karla had not
            helped or lifted up. Karla knows the people across industry, academia, advocacy, startups and professional
            societies, and has become the go-to connector for clinicians who want to work with industry, and for industry
            looking for clinical voices. This site brings that rolodex together so more great people get seen.
          </p>
          <Link className="btn btn-outline" href="/work-with-me">
            Work with Karla
          </Link>
        </div>
      </section>

      {latest && (
        <section className="section">
          <div className="container">
            <h2>On the podcast</h2>
            <div className="card">
              <span className="pill gold">Episode {latest.number}</span>
              <span className="pill">{latest.status}</span>
              <h3>
                {latest.title}: {latest.guest}
              </h3>
              <p>{latest.summary}</p>
              <Link href="/podcast">All episodes →</Link>
            </div>
          </div>
        </section>
      )}

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <h2>Not sure who you need?</h2>
          <p>Ask the concierge. Describe your event, board seat or question and it will suggest people and organizations.</p>
          <Link className="btn btn-primary" href="/ask">
            Ask the concierge
          </Link>
        </div>
      </section>
    </>
  );
}
