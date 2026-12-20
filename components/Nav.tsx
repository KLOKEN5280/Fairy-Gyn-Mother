import Link from "next/link";

const links = [
  { href: "/podcast", label: "Podcast" },
  { href: "/experts", label: "Expert Directory" },
  { href: "/connect", label: "Connect" },
  { href: "/ask", label: "Ask the Concierge" },
  { href: "/work-with-me", label: "Work With Me" },
  { href: "/join", label: "Join" },
];

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="container">
        <Link href="/" className="brand">
          Fairy <span>Gyn</span> Mother
        </Link>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link className="link" href={l.href}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
