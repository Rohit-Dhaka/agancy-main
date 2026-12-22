import { Code2, Smartphone, Palette, Search, Cloud, ShieldCheck, Landmark, ShoppingCart, HeartPulse, GraduationCap, Truck, Building2 } from "lucide-react";

export const site = {
  name: "YourAgency",
  tagline: "Hum aapke idea ko scalable digital product banate hain.",
  email: "hello@youragency.com",
  phone: "+91 98765 43210",
  address: "Sonipat, Haryana, India",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  { title: "Web Development", icon: Code2, text: "Fast, SEO-friendly aur scalable websites aur web apps." },
  { title: "Mobile Apps", icon: Smartphone, text: "iOS aur Android ke liye smooth cross-platform apps." },
  { title: "UI/UX Design", icon: Palette, text: "User research par based clean aur modern design." },
  { title: "SEO & Marketing", icon: Search, text: "Google par ranking aur zyada leads ke liye strategy." },
  { title: "Cloud & DevOps", icon: Cloud, text: "Secure hosting, CI/CD aur 99.9% uptime setup." },
  { title: "Maintenance & Support", icon: ShieldCheck, text: "Launch ke baad bhi updates, security aur 24/7 support." },
];

export const processSteps = [
  { title: "Discovery", text: "Aapke goals, users aur requirements samajhte hain." },
  { title: "Design", text: "Wireframes aur UI banate hain, aapka approval lete hain." },
  { title: "Development", text: "Clean code ke saath weekly updates dete hain." },
  { title: "Launch & Support", text: "Testing, deployment aur uske baad ongoing support." },
];

export const technologies = [
  "Next.js", "React", "Node.js", "Express", "TypeScript", "MongoDB",
  "PostgreSQL", "Tailwind CSS", "React Native", "Docker", "AWS", "Figma",
];

export const industries = [
  { title: "Finance", icon: Landmark },
  { title: "E-commerce", icon: ShoppingCart },
  { title: "Healthcare", icon: HeartPulse },
  { title: "Education", icon: GraduationCap },
  { title: "Logistics", icon: Truck },
  { title: "Real Estate", icon: Building2 },
];

export const testimonials = [
  { name: "Rohit Sharma", role: "CEO, ShopKart", text: "Team ne time par delivery di aur hamari sales 40% badh gayi." },
  { name: "Priya Verma", role: "Founder, EduLearn", text: "Communication bahut clear thi. Product bilkul waisa bana jaisa socha tha." },
  { name: "Amit Singh", role: "CTO, FinEdge", text: "Code quality aur security dono top level ki hai. Highly recommended." },
];

export const faqs = [
  { q: "Ek website banane me kitna time lagta hai?", a: "Simple website 2-3 hafte, bade web app me 2-4 mahine lagte hain. Exact time scope par depend karta hai." },
  { q: "Cost kitni hoti hai?", a: "Cost features aur design par depend karti hai. Free consultation me hum aapko fixed quote dete hain." },
  { q: "Launch ke baad support milta hai?", a: "Haan, hum maintenance plans dete hain jisme updates, backups aur bug fixes shamil hain." },
  { q: "Kya aap existing website redesign karte hain?", a: "Bilkul. Hum purani site ka audit karke naya design aur better performance dete hain." },
  { q: "Source code kiska hota hai?", a: "Final payment ke baad poora source code aur ownership aapki hoti hai." },
];