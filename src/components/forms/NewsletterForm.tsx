"use client";
import { useState } from "react";
import { apiPost } from "@/lib/api";

export default function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    setStatus("loading");
    const { ok } = await apiPost("/public/newsletter/subscribe", { email, source: "footer" });
    setStatus(ok ? "success" : "error");
    if (ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="flex gap-2">
        <input
          name="email"
          type="email"
          required
          placeholder="Your email"
          aria-label="Email"
          className="min-w-0 flex-1 rounded-lg border border-canvas/20 bg-canvas/10 px-3 py-2 text-sm text-canvas outline-none placeholder:text-canvas/50 focus:border-primary"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {status === "loading" ? "..." : "Join"}
        </button>
      </div>
      {status === "success" && <p className="mt-2 text-sm text-success">Subscribed. Thank you!</p>}
      {status === "error" && <p className="mt-2 text-sm text-danger">Try again later.</p>}
    </form>
  );
}
