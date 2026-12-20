"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/owner/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    setBusy(false);
    if (!res.ok) return setError(data.error || "Sign-in failed.");
    router.refresh();
  }

  return (
    <form className="card" onSubmit={submit} style={{ maxWidth: 420 }}>
      <label htmlFor="pw">Owner password</label>
      <input
        id="pw"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", margin: "8px 0 14px" }}
        autoComplete="current-password"
      />
      <button className="btn btn-primary" disabled={busy || !password}>
        Sign in
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
