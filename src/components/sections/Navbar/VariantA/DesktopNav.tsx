import { cn } from "@/lib/utils";
import type { Dict } from "@/i18n/types";

interface DesktopNavProps {
  dict: Dict;
  className?: string;
}

export const DesktopNav = ({ dict, className }: DesktopNavProps) => {
  const navItems = [
    { label: dict.nav.home, href: "#home" },
    { label: dict.nav.about, href: "#about" },
    { label: dict.nav.reviews, href: "#reviews" },
  ];

  return (
    <nav className={cn("hidden md:flex items-center space-x-6", className)}>
      {navItems.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};