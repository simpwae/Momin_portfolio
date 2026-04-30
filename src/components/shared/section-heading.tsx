import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  id,
  children,
  subtitle,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12", align === "center" && "text-center", className)}>
      <h2
        id={id}
        className="text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {children}
      </h2>
      {subtitle && (
        <p className="mt-3 text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
