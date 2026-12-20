import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          <strong>Fairy Gyn Mother</strong> · Connecting across healthcare spaces: Advocacy, Education and Innovation.
        </p>
        <p>
          <a href="https://www.instagram.com/fairygynmother" target="_blank" rel="noopener noreferrer">
            Instagram @fairygynmother
          </a>{" "}
          · <a href="mailto:info@fairygynmother.org">info@fairygynmother.org</a> · <Link href="/owner">Owner console</Link>
        </p>
        <p className="muted" style={{ color: "#c9a9b8" }}>
          Content on this site is for general education and is not medical advice. Always talk with your own clinician
          about your health. In an emergency, call 911.
        </p>
        <p style={{ color: "#c9a9b8" }}>© {new Date().getFullYear()} Karla F. Loken, DO. All rights reserved.</p>
      </div>
    </footer>
  );
}
