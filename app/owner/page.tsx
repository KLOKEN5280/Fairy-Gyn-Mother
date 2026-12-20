import type { Metadata } from "next";
import LoginForm from "@/components/owner/LoginForm";
import OwnerConsole from "@/components/owner/OwnerConsole";
import { isOwner } from "@/lib/owner-auth";

export const metadata: Metadata = { title: "Owner Console", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Owner() {
  let signedIn = false;
  try {
    signedIn = await isOwner();
  } catch {
    signedIn = false;
  }
  return (
    <section className="section">
      <div className="container">
        <h1>Owner Console</h1>
        <p className="muted">Your private AI assistants for the podcast, outreach, expert matching and social media.</p>
        {signedIn ? <OwnerConsole /> : <LoginForm />}
      </div>
    </section>
  );
}
