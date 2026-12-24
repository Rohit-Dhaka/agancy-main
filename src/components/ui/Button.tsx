import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "light" | "dark" | "gradient";
type Size = "sm" | "md" | "lg";

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const styles: Record<Variant, string> = {
  // Solid purple. Main action.
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  // Soft purple background. Second action next to a primary button.
  secondary: "bg-primary/10 text-primary hover:bg-primary/20",
  // Thin border, neutral. For light backgrounds.
  outline: "border border-default text-foreground hover:bg-surface hover:border-primary hover:text-primary",
  // No background or border. Low-key links that look like buttons.
  ghost: "text-foreground hover:bg-surface hover:text-primary",
  // White button. For dark or purple sections.
  light: "bg-canvas text-primary hover:bg-surface",
  // Black button. Strong contrast on light backgrounds.
  dark: "bg-foreground text-canvas hover:bg-foreground/90",
  // Purple to dark gradient with a glow. For big calls to action.
  gradient:
    "bg-gradient-to-r from-primary to-foreground text-primary-foreground shadow-lg shadow-primary/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: Props) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 disabled:pointer-events-none disabled:opacity-60",
    styles[variant],
    sizes[size],
    className
  );

  if (href) {
    // Outside links open normally. Inside links use the Next.js router.
    if (/^(https?:)?\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a href={href} className={cls}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}