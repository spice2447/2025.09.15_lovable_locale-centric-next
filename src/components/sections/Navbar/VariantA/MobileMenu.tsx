import { cn } from "@/lib/utils";
import { useParams } from "react-router-dom";
import type { Dict } from "@/i18n/types";

interface MobileMenuProps {
  dict: Dict;
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu = ({ dict, isOpen, onClose }: MobileMenuProps) => {
  const { locale } = useParams();
  
  const navItems = [
    { label: dict.nav.home, href: "" },
    { label: dict.nav.about, href: "about" },
    { label: dict.nav.reviews, href: "reviews" },
    { label: dict.nav.contacts, href: "contacts" },
  ];

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black/50 md:hidden" 
        onClick={onClose}
      />
      <div className={cn(
        "fixed right-0 top-16 z-50 h-[calc(100vh-4rem)] w-full max-w-sm bg-background border-l shadow-lg md:hidden",
        isOpen ? "animate-slide-in" : "hidden"
      )}>
        <nav className="flex flex-col p-6 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={`/${locale}/${item.href}`}
              onClick={onClose}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
};