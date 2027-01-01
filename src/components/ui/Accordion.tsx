// "use client";

// import { useId, useState } from "react";
// import { Minus, Plus } from "lucide-react";
// import { cn } from "@/lib/utils";

// export type AccordionItem = { q: string; a: string };

// export default function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
//   const [open, setOpen] = useState<number | null>(0);
//   const baseId = useId();

//   return (
//     <div className={cn("space-y-5", className)}>
//       {items.map((item, index) => {
//         const isOpen = open === index;
//         const buttonId = `${baseId}-q-${index}`;
//         const panelId = `${baseId}-a-${index}`;

//         return (
//           <div key={item.q} className="rounded-xl border border-primary/15 bg-canvas">
//             <h3>
//               <button
//                 id={buttonId}
//                 type="button"
//                 aria-expanded={isOpen}
//                 aria-controls={panelId}
//                 onClick={() => setOpen(isOpen ? null : index)}
//                 className="flex w-full items-center justify-between gap-4 px-5 py-6 text-left font-heading text-base font-bold text-foreground sm:px-6 sm:py-7 sm:text-xl"
//               >
//                 {item.q}
//                 {isOpen ? (
//                   <Minus className="size-5 shrink-0" aria-hidden="true" />
//                 ) : (
//                   <Plus className="size-5 shrink-0" aria-hidden="true" />
//                 )}
//               </button>
//             </h3>

//             <div
//               id={panelId}
//               role="region"
//               aria-labelledby={buttonId}
//               className={cn(
//                 "grid transition-all duration-300 ease-out",
//                 isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
//               )}
//             >
//               <div className="overflow-hidden">
//                 <p className="px-5 pb-6 text-base leading-relaxed text-foreground sm:px-6 sm:text-lg">{item.a}</p>
//               </div>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );
// }