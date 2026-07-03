import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

const variants = {
  primary:
    "gradient-accent text-white shadow-lg hover:scale-[1.02] shadow-[color-mix(in_srgb,var(--accent)_25%,transparent)] hover:shadow-[color-mix(in_srgb,var(--accent)_40%,transparent)]",
  secondary:
    "bg-surface-elevated text-theme border border-theme hover:bg-accent-muted backdrop-blur-sm",
  outline:
    "border border-accent-theme text-accent-theme hover:bg-accent-muted",
  ghost: "text-muted-theme hover:text-theme hover:bg-accent-muted",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  href,
  external,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
