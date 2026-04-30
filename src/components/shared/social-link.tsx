import { LucideIcon } from "lucide-react";
import { Icon } from "@/components/shared/icon";
import { cn } from "@/lib/utils";

interface SocialLinkProps {
  href: string;
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
  className?: string;
}

export function SocialLink({ href, label, icon, children, className }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      <Icon icon={icon} className="size-4" />
      {children}
    </a>
  );
}
