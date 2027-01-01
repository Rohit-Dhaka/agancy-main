import type { Stat, Reason, Member, Photo } from "@/types/about";

// Replace all sample values with real ones before going live
export const stats: Stat[] = [
  { value: "50+", label: "Projects delivered" },
  { value: "30+", label: "Happy clients" },
  { value: "5", label: "Years of experience" },
];

export const reasons: Reason[] = [
  { title: "Clean code", text: "Readable, tested code that your next developer can work with." },
  { title: "Clear timelines", text: "You know what ships and when, with regular progress updates." },
  { title: "Built to grow", text: "We plan the structure so new features fit in later." },
  { title: "Support after launch", text: "We stay around for fixes, updates and maintenance." },
];

export const team: Member[] = [
  { name: "Member One", role: "Founder" },
  { name: "Member Two", role: "Frontend developer" },
  { name: "Member Three", role: "Backend developer" },
  { name: "Member Four", role: "UI designer" },
];

export const photos: Photo[] = [
  { src: "/images/about/work-1.jpg", alt: "Team working at desks" },
  { src: "/images/about/work-2.jpg", alt: "Planning session" },
  { src: "/images/about/work-3.jpg", alt: "Office space" },
];