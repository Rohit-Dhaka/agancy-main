import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = {
  href?: string;
  variant?: "primary" | "outline" | "light";
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const styles = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-700",
  outline: "border border-slate-300 text-slate-800 hover:bg-slate-100",
  light: "bg-white text-indigo-700 hover:bg-indigo-50",
};

export default function Button({ href, variant = "primary", className, children, ...rest }: Props) {
  const cls = cn(
    "inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition disabled:opacity-60",
    styles[variant],
    className
  );
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
