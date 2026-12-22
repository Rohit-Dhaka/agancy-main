"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
      {items.map((item, i) => (
        <div key={i}>
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium text-slate-900"
          >
            {item.q}
            <ChevronDown className={cn("h-5 w-5 shrink-0 transition", open === i && "rotate-180")} />
          </button>
          {open === i && <p className="px-5 pb-5 text-slate-600">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}
