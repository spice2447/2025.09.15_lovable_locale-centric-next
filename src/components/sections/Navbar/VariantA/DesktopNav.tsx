import { cn } from "@/lib/utils";
import { useParams } from "react-router-dom";
import type { Dict } from "@/i18n/types";

interface DesktopNavProps {
  dict: Dict;
  className?: string;
}

export const DesktopNav = ({ dict, className }: DesktopNavProps) => {
  const { locale } = useParams();
  
  const navItems = [
    { label: dict.nav.home, href: "" },
    { label: dict.nav.about, href: "about" },
    { label: dict.nav.reviews, href: "reviews" },
    { label: dict.nav.contacts, href: "contacts" },
  ];

  return (
    <nav className={cn("hidden md:flex items-center space-x-6", className)}>
      {navItems.map((item) => (
        <a
          key={item.href}
          href={`/${locale}/${item.href}`}
          className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};