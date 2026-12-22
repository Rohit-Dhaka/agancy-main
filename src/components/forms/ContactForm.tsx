"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { apiPost } from "@/lib/api";
import { services } from "@/lib/site";

const input = "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("loading");
    const body = Object.fromEntries(new FormData(form));
    const { ok } = await apiPost("/public/contact", body);
    setStatus(ok ? "success" : "error");
    if (ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-slate-100 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your Name" className={input} />
        <input name="email" type="email" required placeholder="Email" className={input} />
        <input name="phone" placeholder="Phone" className={input} />
        <select name="service" className={input} defaultValue="">
          <option value="" disabled>Select Service</option>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
      </div>
      <textarea name="message" required rows={5} placeholder="Tell us about your project" className={input} />
      <Button type="submit" disabled={status === "loading"} className="w-full">
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
      {status === "success" && <p className="text-sm text-emerald-600">Message bhej diya gaya. Hum jaldi contact karenge.</p>}
      {status === "error" && <p className="text-sm text-rose-600">Kuch galat hua. Dobara try karein.</p>}
    </form>
  );
}