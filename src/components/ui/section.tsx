import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "center",
}: {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {label && (
        <span className="mb-3 inline-block rounded-full border border-accent-theme bg-accent-muted px-4 py-1 text-xs font-semibold uppercase tracking-widest text-accent-theme">
          {label}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-theme sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-1 w-12 rounded-full gradient-accent opacity-60",
          align === "center" && "mx-auto"
        )}
      />
      {description && (
        <p className="mt-4 text-lg text-muted-theme">{description}</p>
      )}
    </div>
  );
}

export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "glass-card p-6 transition-all duration-300",
        hover && "glass-card-hover",
        className
      )}
    >
      {children}
    </div>
  );
}
